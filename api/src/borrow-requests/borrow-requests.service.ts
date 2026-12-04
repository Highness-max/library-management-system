import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({ where: { id: dto.bookId } });
    
    if (!book) throw new NotFoundException('Book not found');
    if (book.availableCopies <= 0) throw new BadRequestException('No available copies left');

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
        status: 'REQUESTED',
      },
      include: { book: true, user: true }
    });
  }

  async findAllForUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { requestDate: 'desc' }
    });
  }

  async findAllForAdmin() {
    return this.prisma.borrowRequest.findMany({
      include: { user: true, book: true },
      orderBy: { requestDate: 'desc' }
    });
  }

  async updateStatus(id: number, status: BorrowStatus, dueDateString?: string) {
    const request = await this.prisma.borrowRequest.findUnique({ 
      where: { id }, 
      include: { book: true } 
    });
    if (!request) throw new NotFoundException('Request not found');

    if (status === 'BORROWED' && request.status === 'APPROVED') {
      await this.prisma.book.update({
        where: { id: request.bookId },
        data: { availableCopies: { decrement: 1 } },
      });
    } else if (status === 'RETURNED' && request.status === 'BORROWED') {
      await this.prisma.book.update({
        where: { id: request.bookId },
        data: { availableCopies: { increment: 1 } },
      });
    }

    let fineAmount = request.fineAmount;
    let returnDate = request.returnDate;

    if (status === 'RETURNED') {
      returnDate = new Date();
      if (request.dueDate) {
        fineAmount = calculateFine(request.dueDate, returnDate);
      }
    }

    let dueDate = request.dueDate ? new Date(request.dueDate) : undefined;
    if (status === 'APPROVED' && dueDateString) {
      dueDate = new Date(dueDateString);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status,
        dueDate,
        returnDate,
        fineAmount,
      },
    });
  }

  async payFine(id: number, userId: number) {
    const request = await this.prisma.borrowRequest.findFirst({ 
      where: { id, userId } 
    });
    
    if (!request) throw new NotFoundException('Request not found');
    if (request.fineAmount <= 0) throw new BadRequestException('No fine to pay');
    if (request.isPaid) throw new ConflictException('Fine already paid');
    
    return this.prisma.borrowRequest.update({
      where: { id },
      data: { isPaid: true, fineAmount: 0 },
    });
  }
}