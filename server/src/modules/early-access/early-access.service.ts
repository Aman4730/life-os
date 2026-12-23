import { HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import Redis from "ioredis";
import { EarlyAccessSignup } from "./early-access.entity";
import { REDIS_CLIENT } from "../redis/redis.module";
import { CreateEarlyAccessDto } from "./dto/create-early-access.dto";

const RATE_LIMIT_WINDOW_SECONDS = 60 * 60;
const RATE_LIMIT_MAX_PER_IP = 100;

@Injectable()
export class EarlyAccessService {
  constructor(
    @InjectRepository(EarlyAccessSignup)
    private readonly signups: Repository<EarlyAccessSignup>,
    @Inject(REDIS_CLIENT) private readonly redis: Redis
  ) {}

  async create(
    dto: CreateEarlyAccessDto,
    ip: string
  ): Promise<{ signup: EarlyAccessSignup; alreadyRegistered: boolean }> {
    await this.enforceRateLimit(ip);

    const email = dto.email.toLowerCase();
    const existing = await this.signups.findOne({ where: { email } });
    if (existing) {
      existing.name = dto.name.trim();
      existing.focus = dto.focus?.trim() || null;
      const signup = await this.signups.save(existing);
      return { signup, alreadyRegistered: true };
    }

    const signup = await this.signups.save(
      this.signups.create({
        email,
        name: dto.name.trim(),
        focus: dto.focus?.trim() || null,
      })
    );
    return { signup, alreadyRegistered: false };
  }

  private async enforceRateLimit(ip: string) {
    const key = `rate:early-access:${ip}`;
    const count = await this.redis.incr(key);
    if (count === 1) {
      await this.redis.expire(key, RATE_LIMIT_WINDOW_SECONDS);
    }
    if (count > RATE_LIMIT_MAX_PER_IP) {
      throw new HttpException(
        { error: "Rate limit exceeded for your IP address (100/hour). Please try again later or from a different network.", code: "rate_limited" },
        HttpStatus.TOO_MANY_REQUESTS
      );
    }
  }
}
