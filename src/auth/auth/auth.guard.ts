import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    // the header looks like: "Bearer eyJhbGci..."
    const token = request.headers.authorization?.split(' ')[1];

    try {
      const data = await this.jwtService.verifyAsync(token);
      request.userId = data.userId; // remember who is logged in
    } catch {
      throw new UnauthorizedException('Please login');
    }
    return true;
  }
}