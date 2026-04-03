import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Req,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
} from './auth.constants';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(
    @Body() body: { username: string; password: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.login(body.username, body.password);
    res.cookie(AUTH_COOKIE_NAME, result.access_token, authCookieOptions);
    return { user: result.user };
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(AUTH_COOKIE_NAME, {
      path: authCookieOptions.path,
      httpOnly: true,
      sameSite: authCookieOptions.sameSite,
      secure: authCookieOptions.secure,
    });
    return { message: 'Вы вышли из системы' };
  }

  @UseGuards(JwtAuthGuard)
  @Get('check')
  async check(@Req() req: any) {
    return { user: req.user };
  }
}
