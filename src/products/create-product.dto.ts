import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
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
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  price: number;

  @ApiProperty({
    example: 20,
    description: 'Высота продукта',
  })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  heightChair: number;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  heightSeat: number;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  heightBack: number;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  seatWidth: number;

  @IsString()
  @MinLength(1)
  color: string;
}
