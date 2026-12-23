import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { EarlyAccessSignup } from "./early-access.entity";
import { EarlyAccessController } from "./early-access.controller";
import { EarlyAccessService } from "./early-access.service";

@Module({
  imports: [TypeOrmModule.forFeature([EarlyAccessSignup])],
  controllers: [EarlyAccessController],
  providers: [EarlyAccessService],
})
export class EarlyAccessModule {}
