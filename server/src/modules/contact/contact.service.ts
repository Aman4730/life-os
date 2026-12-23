import { HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import Redis from "ioredis";
import { ContactMessage } from "./contact.entity";
import { REDIS_CLIENT } from "../redis/redis.module";
import { CreateContactDto } from "./dto/create-contact.dto";

const RATE_LIMIT_WINDOW_SECONDS = 60 * 60;
const RATE_LIMIT_MAX_PER_IP = 100;

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactMessage) private readonly messages: Repository<ContactMessage>,
    @Inject(REDIS_CLIENT) private readonly redis: Redis
  ) {}

  async create(dto: CreateContactDto, ip: string): Promise<ContactMessage> {
    await this.enforceRateLimit(ip);

    return this.messages.save(
      this.messages.create({
        name: dto.name.trim(),
        email: dto.email.toLowerCase(),
        subject: dto.subject.trim(),
        message: dto.message.trim(),
      })
    );
  }

  private async enforceRateLimit(ip: string) {
    const key = `rate:contact:${ip}`;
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
