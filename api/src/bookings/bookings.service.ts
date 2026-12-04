import { Injectable, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const space = await this.prisma.space.findUnique({ where: { id: dto.spaceId } });
    if (!space) throw new NotFoundException('Study space not found');

    const bookingDate = new Date(dto.date);
    const startTime = new Date(`1970-01-01T${dto.startTime}Z`); 
    const endTime = new Date(`1970-01-01T${dto.endTime}Z`);

    if (startTime >= endTime) {
      throw new BadRequestException('End time must be after start time');
    }

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: bookingDate,
        status: { in: ['PENDING', 'CONFIRMED'] },
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    });

    if (conflict) {
      throw new ConflictException('This space is already booked for that time slot');
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: bookingDate,
        startTime,
        endTime,
        status: 'PENDING',
      },
      include: { space: true }
    });
  }

  async findAllForUser(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { space: true },
      orderBy: { date: 'desc' }
    });
  }

  async findAllForAdmin() {
    return this.prisma.booking.findMany({
      include: { user: true, space: true },
      orderBy: { date: 'desc' }
    });
  }
}