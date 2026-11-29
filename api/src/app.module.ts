import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { GenresModule } from './genres/genres.module';
import { UsersModule } from './users/users.module';
import { ThrottlerModule } from '@nestjs/throttler'; // <-- ADD

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{
      ttl: 60000, // 1 minute
      limit: 5,   // max 5 requests per minute
    }]), // <-- ADD
    PrismaModule,
    AuthModule,
    BooksModule,
    GenresModule,
    UsersModule, // <-- ADD
  ],
})
export class AppModule {}