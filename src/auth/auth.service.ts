import { Injectable, OnModuleInit, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import { Model } from 'mongoose';
import { LoginDto } from './login.dto/login.dto.js';
import { User } from '../users/user.schema/user.schema.js';



@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  // runs when the app starts: creates the first admin
  async onModuleInit() {
    const admin = await this.userModel.findOne({ isAdmin: true });
    if (!admin) {
      const password = await bcrypt.hash('admin12345', 10);
      await this.userModel.create({ name: 'Admin', email: 'admin@test.com', password, isAdmin: true });
    }
  }

  async login(dto: LoginDto) {
    const user = await this.userModel.findOne({ email: dto.email });
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Wrong email or password');
    }
    const token = await this.jwtService.signAsync({ userId: user.id });
    return { token };
  }
}