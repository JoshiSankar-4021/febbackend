/*
  Warnings:

  - Added the required column `rollnumber` to the `user_people` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "user_people" ADD COLUMN     "rollnumber" INTEGER NOT NULL;
