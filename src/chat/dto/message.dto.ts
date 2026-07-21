import { IsString, MaxLength, MinLength } from 'class-validator';

export class MessageDto {
  @IsString()
  @MinLength(1)
  @MaxLength(50)
  user: string;

  @IsString()
  @MinLength(1)
  @MaxLength(50)
  text: string;
}
