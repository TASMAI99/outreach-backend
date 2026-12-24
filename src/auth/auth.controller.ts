import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { LoginDto } from './login.dto/login.dto.js';
import { AuthService } from './auth.service.js';
import { AuthGuard } from './auth/auth.guard.js';


@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

    @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() request: any) {
    return { userId: request.userId };
  }
}