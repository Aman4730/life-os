import { MigrationInterface, QueryRunner } from "typeorm";

export class InitEarlyAccess1758100000000 implements MigrationInterface {
  name = "InitEarlyAccess1758100000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    await queryRunner.query(`
      CREATE TABLE "early_access_signups" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "email" varchar NOT NULL,
        "name" varchar NOT NULL,
        "focus" varchar,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_early_access_signups" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_early_access_signups_email" UNIQUE ("email")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "early_access_signups"`);
  }
}
