import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsPositive, IsString, MinLength } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({
    example: 'Молоко',
    description: 'Название продукта',
  })
  @IsString()
  @MinLength(1)
  title: string;

  @ApiProperty({
    example: 'Описание молока',
    description: 'Описание продукта',
  })
  @IsString()
  @MinLength(1)
  description: string;

  @ApiProperty({
    example: 500,
    description: 'Цена продукта',
  })
  @IsNumber()
  @IsPositive()
  price: number;

  @ApiProperty({
    example: 20,
    description: 'Высота продукта',
  })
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
