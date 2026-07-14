import { Injectable } from '@nestjs/common';
import { IUser } from './users.interface';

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
}
