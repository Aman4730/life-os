import { Body, Controller, Post, Req } from "@nestjs/common";
import type { Request } from "express";
import { EarlyAccessService } from "./early-access.service";
import { CreateEarlyAccessDto } from "./dto/create-early-access.dto";

@Controller("early-access")
export class EarlyAccessController {
  constructor(private readonly earlyAccessService: EarlyAccessService) {}

  @Post()
  async create(@Body() dto: CreateEarlyAccessDto, @Req() req: Request) {
    const { signup, alreadyRegistered } = await this.earlyAccessService.create(
      dto,
      req.ip || "unknown"
    );
    return { id: signup.id, email: signup.email, alreadyRegistered };
  }
}
