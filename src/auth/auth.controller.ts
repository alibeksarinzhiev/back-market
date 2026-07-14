import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RegisterDto } from './register.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() body: { login: string; password: string }) {
    const user = await this.authService.validateUser(body.login, body.password);

    if (!user) {
      throw new UnauthorizedException('Неверный логин или пароль');
    }
    return this.authService.login(user);
  }

  // Эндпоинт на который мы отправляем запрос, принимает только login и password
  @Post('register')
  register(@Body() dto: RegisterDto) {
    // она вызывает функцию register из authService
    return this.authService.register(dto.login, dto.password);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}
