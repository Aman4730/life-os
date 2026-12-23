import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateEarlyAccessDto {
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  name!: string;

  @IsEmail()
  email!: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  focus?: string;
}
