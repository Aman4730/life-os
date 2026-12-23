import { Body, Controller, Post, Req } from "@nestjs/common";
import type { Request } from "express";
import { ContactService } from "./contact.service";
import { CreateContactDto } from "./dto/create-contact.dto";

@Controller("contact")
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  async create(@Body() dto: CreateContactDto, @Req() req: Request) {
    const message = await this.contactService.create(dto, req.ip || "unknown");
    return { id: message.id };
  }
}
