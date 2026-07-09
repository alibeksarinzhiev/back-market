import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './create-product.dto';

@Injectable()
export class ProductsService {
  private products = [
    {
      id: '14',
      title: 'Кресло Samurai S-2.04 плюс вторая строка',
      description:
        'Здесь будет более подробно развернуто ключевое. У нас есть шоурумы в Москве и Санкт-Петербурге, где мы всегда рады    У нас есть шоурумы в Москве и Санкт-Петербурге, где мы всегда рады видеть вас.',
      price: 22000,
      heightChair: 1200,
      heightSeat: 500,
      heightBack: 780,
      seatWidth: 560,
      color: 'Серый',
    },
    {
      id: '15',
      title: 'Кресло Samurai S-2.04 плюс вторая строка',
      description:
        'Здесь будет более подробно развернуто ключевое. У нас есть шоурумы в Москве и Санкт-Петербурге, где мы всегда рады    У нас есть шоурумы в Москве и Санкт-Петербурге, где мы всегда рады видеть вас.',
      price: 19000,
      heightChair: 1100,
      heightSeat: 400,
      heightBack: 675,
      seatWidth: 460,
      color: 'Красный',
    },
    {
      id: '16',
      title: 'Кресло Samurai S-2.04 плюс вторая строка',
      description:
        'Здесь будет более подробно развернуто ключевое. У нас есть шоурумы в Москве и Санкт-Петербурге, где мы всегда рады    У нас есть шоурумы в Москве и Санкт-Петербурге, где мы всегда рады видеть вас.',
      price: 24990,
      heightChair: 1800,
      heightSeat: 600,
      heightBack: 835,
      seatWidth: 610,
      color: 'Зеленый',
    },
  ];

  getAll() {
    console.log('данные получены');
    return this.products;
  }
  getOne(id: string) {
    const oneproduct = this.products.find((item) => item.id === id);

    if (!oneproduct) {
      throw new NotFoundException(`Товар с id ${id} не найден`);
    }
    return oneproduct;
  }
  create(dto: CreateProductDto) {
    const newProduct = {
      id: String(Date.now()),
      title: dto.title,
      price: dto.price,
      description: dto.description,
      heightChair: dto.heightChair,
      heightSeat: dto.heightSeat,
      heightBack: dto.heightBack,
      seatWidth: dto.seatWidth,
      color: dto.color,
    };
    this.products.push(newProduct);
    return newProduct;
  }
}
