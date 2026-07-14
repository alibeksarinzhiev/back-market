import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(login: string, password: string) {
    const user = this.usersService.findByLogin(login);

    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);

      if (isMatch) {
        return {
          id: user.id,
          login: user.login,
        };
      }
      return null;
    }
  }

  login(user: any) {
    const payload = { login: user.login, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(login: string, password: string) {
    // вызывает функцию create из usersService
    const user = await this.usersService.create(login, password);
    // мы получили нового юзера и сразу же его залогинили
    return this.login({ id: user.id, login: user.login });
  }
}
