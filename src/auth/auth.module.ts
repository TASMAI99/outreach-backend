import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';


@Module({
  imports: [
    UsersModule,
    // for learning only: move the secret to a .env file later
    JwtModule.register({ global: true, secret: 'suke majama', signOptions: { expiresIn: '8h' } }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}