import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { LocalAuthGuard } from './local-auth.guard';

@Module({
  imports: [UsersModule],
  providers: [AuthService, LocalAuthGuard],
})
export class AuthModule {}
