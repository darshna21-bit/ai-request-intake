import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateRequestDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(10, { message: 'Message must be at least 10 characters' })
  message: string;
}
