-- CreateTable
CREATE TABLE "user_people" (
    "people_id" SERIAL NOT NULL,
    "user_name" TEXT NOT NULL DEFAULT 'joshi',

    CONSTRAINT "user_people_pkey" PRIMARY KEY ("people_id")
);
