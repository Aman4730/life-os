import "reflect-metadata";
import { config } from "dotenv";
import { DataSource } from "typeorm";
import { EarlyAccessSignup } from "../modules/early-access/early-access.entity";
import { NewsletterSubscriber } from "../modules/newsletter/newsletter.entity";
import { ContactMessage } from "../modules/contact/contact.entity";

config();

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  entities: [EarlyAccessSignup, NewsletterSubscriber, ContactMessage],
  migrations: [__dirname + "/migrations/*.{ts,js}"],
  synchronize: false,
});
