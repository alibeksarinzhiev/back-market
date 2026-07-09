import { IsNumber, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @MinLength(1)
  title: string;

  @IsString()
  @MinLength(1)
  description: string;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsNumber()
  @IsPositive()
  heightChair: number;

  @IsNumber()
  @IsPositive()
  heightSeat: number;

  @IsNumber()
  @IsPositive()
  heightBack: number;

  @IsNumber()
  @IsPositive()
  seatWidth: number;

  @IsString()
  @MinLength(1)
  color: string;
}
