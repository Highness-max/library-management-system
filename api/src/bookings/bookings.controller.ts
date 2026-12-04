import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateBookingDto) {
    return this.bookingsService.create(req.user.userId, dto);
  }

  @Get('my-bookings')
  findMyBookings(@Req() req: any) {
    return this.bookingsService.findAllForUser(req.user.userId);
  }

  @Get('admin/all')
  @UseGuards(RolesGuard)
  @Roles(Role.LIBRARIAN)
  findAllAdmin() {
    return this.bookingsService.findAllForAdmin();
  }
}