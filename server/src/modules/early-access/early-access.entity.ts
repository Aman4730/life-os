import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("early_access_signups")
export class EarlyAccessSignup {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  name!: string;

  @Column({ type: "varchar", nullable: true })
  focus!: string | null;

  @CreateDateColumn()
  createdAt!: Date;
}
