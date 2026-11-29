import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: any) {
    // req.user is populated by the JwtStrategy we wrote!
    return {
      message: 'This is a protected profile route',
      user: req.user,
    };
  }
}