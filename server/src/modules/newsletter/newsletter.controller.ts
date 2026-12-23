import { Body, Controller, Post, Req } from "@nestjs/common";
import type { Request } from "express";
import { NewsletterService } from "./newsletter.service";
import { SubscribeDto } from "./dto/subscribe.dto";

@Controller("newsletter")
export class NewsletterController {
  constructor(private readonly newsletterService: NewsletterService) {}

  @Post()
  async subscribe(@Body() dto: SubscribeDto, @Req() req: Request) {
    const { subscriber, alreadySubscribed } = await this.newsletterService.subscribe(
      dto,
      req.ip || "unknown"
    );
    return { id: subscriber.id, email: subscriber.email, alreadySubscribed };
  }
}
