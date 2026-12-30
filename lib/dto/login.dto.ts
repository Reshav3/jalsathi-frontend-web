import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Please enter a valid email' })
  email = '';

  @IsNotEmpty({ message: 'Password is required' })
  @IsString()
  password = '';
}