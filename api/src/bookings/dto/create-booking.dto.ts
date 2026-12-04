import { IsInt, IsNotEmpty, IsDateString } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  @IsNotEmpty()
  spaceId!: number;

  @IsDateString()
  @IsNotEmpty()
  date!: string;

  @IsDateString()
  @IsNotEmpty()
  startTime!: string;

  @IsDateString()
  @IsNotEmpty()
  endTime!: string;
}