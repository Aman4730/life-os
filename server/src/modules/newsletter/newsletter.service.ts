import { HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import Redis from "ioredis";
import { NewsletterSubscriber } from "./newsletter.entity";
import { REDIS_CLIENT } from "../redis/redis.module";
import { SubscribeDto } from "./dto/subscribe.dto";

const RATE_LIMIT_WINDOW_SECONDS = 60 * 60;
const RATE_LIMIT_MAX_PER_IP = 100;

@Injectable()
export class NewsletterService {
  constructor(
    @InjectRepository(NewsletterSubscriber)
    private readonly subscribers: Repository<NewsletterSubscriber>,
    @Inject(REDIS_CLIENT) private readonly redis: Redis
  ) {}

  async subscribe(
    dto: SubscribeDto,
    ip: string
  ): Promise<{ subscriber: NewsletterSubscriber; alreadySubscribed: boolean }> {
    await this.enforceRateLimit(ip);

    const email = dto.email.toLowerCase();
    const existing = await this.subscribers.findOne({ where: { email } });
    if (existing) return { subscriber: existing, alreadySubscribed: true };

    const subscriber = await this.subscribers.save(this.subscribers.create({ email }));
    return { subscriber, alreadySubscribed: false };
  }

  private async enforceRateLimit(ip: string) {
    const key = `rate:newsletter:${ip}`;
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
