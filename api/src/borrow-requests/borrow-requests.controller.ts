import { Controller, Get, Post, Body, Patch, Param, UseGuards, ParseIntPipe, Req } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role, BorrowStatus } from '@prisma/client';

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(private readonly borrowRequestsService: BorrowRequestsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateBorrowRequestDto) {
    return this.borrowRequestsService.create(req.user.userId, dto);
  }

  @Get('my-requests')
  findMyRequests(@Req() req: any) {
    return this.borrowRequestsService.findAllForUser(req.user.userId);
  }

  @Post(':id/pay')
  payFine(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.borrowRequestsService.payFine(id, req.user.userId);
  }

  @Get('admin/all')
  @UseGuards(RolesGuard)
  @Roles(Role.LIBRARIAN)
  findAllAdmin() {
    return this.borrowRequestsService.findAllForAdmin();
  }

  @Patch('admin/:id/status')
  @UseGuards(RolesGuard)
  @Roles(Role.LIBRARIAN)
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: BorrowStatus,
    @Body('dueDate') dueDate?: string,
  ) {
    return this.borrowRequestsService.updateStatus(id, status, dueDate);
  }
}