
import {
  IsNotEmpty,
  IsEmail,
  IsString,
  MinLength,
  Matches,
  IsBoolean,
  Equals,
  IsOptional,
} from "class-validator";

import { Match } from "./match.decorator";

// REGISTER VALIDATION

export class RegisterDto {

  @IsString()
  @IsNotEmpty({
    message: "Full name is required",
  })
  @MinLength(3, {
    message: "Name must be at least 3 characters",
  })
  fullName!: string;


  @IsEmail({}, {
    message: "Please enter a valid email address",
  })
  @IsNotEmpty({
    message: "Email is required",
  })
  email!: string;


  @IsNotEmpty({
    message: "Phone number is required",
  })
  @Matches(/^\+?[0-9]{7,15}$/, {
    message: "Please enter a valid phone number",
  })
  phone!: string;


  @IsString()
  @IsNotEmpty({
    message: "Password is required",
  })
  @MinLength(8, {
    message: "Password must be at least 8 characters",
  })
  password!: string;


  @IsNotEmpty({
    message: "Please confirm your password",
  })
  @Match("password", {
    message: "Passwords do not match",
  })
  confirmPassword!: string;


  @IsBoolean()
  @Equals(true, {
    message: "You must accept the terms and conditions",
  })
  termsAccepted!: boolean;
}


// LOGIN VALIDATION

export class LoginDto {

  @IsString()
  @IsNotEmpty({
    message: "Email or phone number is required",
  })
  identifier!: string;


  @IsString()
  @IsNotEmpty({
    message: "Password is required",
  })
  @MinLength(8, {
    message: "Password must be at least 8 characters",
  })
  password!: string;


  @IsOptional()
  @IsBoolean()
  rememberMe?: boolean;
}
