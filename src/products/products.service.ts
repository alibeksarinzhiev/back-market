import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './create-product.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { IProduct } from './product.interface';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  getAll() {
    console.log('данные получены');
    return this.prisma.product.findMany();
  }
  async getOne(id: string) {
    const oneproduct = await this.prisma.product.findUnique({ where: { id } });

    if (!oneproduct) {
      throw new NotFoundException(`Товар с id ${id} не найден`);
    }
    return oneproduct;
  }

  create(dto: CreateProductDto, file: Express.Multer.File) {
    const product: IProduct = {
      ...dto,
      fileName: file.path,
    };

    return this.prisma.product.create({ data: product });
  }
}
