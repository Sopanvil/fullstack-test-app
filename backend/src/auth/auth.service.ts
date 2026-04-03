import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

interface UserRow {
  id: number;
  username: string;
  password: string;
  role: string;
}

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(username: string, password: string) {
    const users: UserRow[] = await this.prisma._db().$queryRaw`
      SELECT id, username, password, role
      FROM "User"
      WHERE username = ${username}
    `;

    if (users.length === 0) {
      throw new UnauthorizedException('Пользователь не найден');
    }

    const user = users[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Неверный пароль');
    }

    const payload = { sub: user.id, username: user.username, role: user.role };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };
  }

  async validateUser(userId: number): Promise<UserRow | null> {
    const users: UserRow[] = await this.prisma._db().$queryRaw`
      SELECT id, username, role
      FROM "User"
      WHERE id = ${userId}
    `;

    return users[0] || null;
  }
}
