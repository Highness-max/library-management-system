/*
  Warnings:

  - The values [PENDING,REJECTED] on the enum `BorrowStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `approvedAt` on the `BorrowRequest` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `BorrowRequest` table. All the data in the column will be lost.
  - You are about to drop the column `dueAt` on the `BorrowRequest` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `BorrowRequest` table. All the data in the column will be lost.
  - You are about to drop the column `requestedAt` on the `BorrowRequest` table. All the data in the column will be lost.
  - You are about to drop the column `returnedAt` on the `BorrowRequest` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `BorrowRequest` table. All the data in the column will be lost.
  - You are about to drop the `StudySpace` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `date` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bookAuthor` to the `BorrowRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bookTitle` to the `BorrowRequest` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "BorrowStatus_new" AS ENUM ('REQUESTED', 'APPROVED', 'BORROWED', 'RETURNED', 'OVERDUE', 'CANCELLED');
ALTER TABLE "BorrowRequest" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "BorrowRequest" ALTER COLUMN "status" TYPE "BorrowStatus_new" USING ("status"::text::"BorrowStatus_new");
ALTER TYPE "BorrowStatus" RENAME TO "BorrowStatus_old";
ALTER TYPE "BorrowStatus_new" RENAME TO "BorrowStatus";
DROP TYPE "BorrowStatus_old";
ALTER TABLE "BorrowRequest" ALTER COLUMN "status" SET DEFAULT 'REQUESTED';
COMMIT;

-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_spaceId_fkey";

-- DropIndex
DROP INDEX "Booking_startTime_endTime_idx";

-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "date" DATE NOT NULL,
ALTER COLUMN "startTime" SET DATA TYPE TIME,
ALTER COLUMN "endTime" SET DATA TYPE TIME;

-- AlterTable
ALTER TABLE "BorrowRequest" DROP COLUMN "approvedAt",
DROP COLUMN "createdAt",
DROP COLUMN "dueAt",
DROP COLUMN "notes",
DROP COLUMN "requestedAt",
DROP COLUMN "returnedAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "bookAuthor" TEXT NOT NULL,
ADD COLUMN     "bookTitle" TEXT NOT NULL,
ADD COLUMN     "dueDate" TIMESTAMP(3),
ADD COLUMN     "fineAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "isPaid" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "requestDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "returnDate" TIMESTAMP(3),
ALTER COLUMN "status" SET DEFAULT 'REQUESTED';

-- DropTable
DROP TABLE "StudySpace";

-- CreateTable
CREATE TABLE "Space" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "capacity" INTEGER NOT NULL,
    "location" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Space_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Space_name_key" ON "Space"("name");

-- CreateIndex
CREATE INDEX "Booking_date_startTime_endTime_idx" ON "Booking"("date", "startTime", "endTime");

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_spaceId_fkey" FOREIGN KEY ("spaceId") REFERENCES "Space"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
