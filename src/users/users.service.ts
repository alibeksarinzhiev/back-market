import { ConflictException, Injectable } from '@nestjs/common';
import { IUser } from './users.interface';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  private readonly users: IUser[] = [
    {
      id: 1,
      login: 'student',
      password: '12345',
    },
    {
      id: 2,
      login: 'teacher',
      password: 'qwerty',
    },
  ];

  findByLogin(login: string) {
    return this.users.find((el) => el.login === login);
  }

  findById(id: number) {
    return this.users.find((el) => el.id === id);
  }

  // создает в массиве нового юзера, но перед этим проверяет есть ли уже такой
  async create(login: string, password: string): Promise<IUser> {
    // сама проверка
    if (this.findByLogin(login)) {
      throw new ConflictException(
        'Пользователь с таким логином уже существует',
      );
    }
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // новый юзер
    const newUser: IUser = {
      id: Date.now(),
      login,
      password: hashedPassword,
    };

    this.users.push(newUser);
    return newUser;
  }
}
