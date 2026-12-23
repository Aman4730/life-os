import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import configuration, { AppConfig } from "./config/configuration";
import { RedisModule } from "./modules/redis/redis.module";
import { EarlyAccessModule } from "./modules/early-access/early-access.module";
import { EarlyAccessSignup } from "./modules/early-access/early-access.entity";
import { NewsletterModule } from "./modules/newsletter/newsletter.module";
import { NewsletterSubscriber } from "./modules/newsletter/newsletter.entity";
import { ContactModule } from "./modules/contact/contact.module";
import { ContactMessage } from "./modules/contact/contact.entity";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const { databaseUrl } = configService.get<AppConfig>("app")!;
        return {
          type: "postgres" as const,
          url: databaseUrl,
          entities: [EarlyAccessSignup, NewsletterSubscriber, ContactMessage],
          synchronize: false,
        };
      },
    }),
    RedisModule,
    EarlyAccessModule,
    NewsletterModule,
    ContactModule,
  ],
})
export class AppModule {}
