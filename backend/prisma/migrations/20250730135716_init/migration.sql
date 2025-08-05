/*
  Warnings:

  - A unique constraint covering the columns `[registrationNumber]` on the table `products` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "ProductType" AS ENUM ('GENERAL', 'PESTICIDE', 'FERTILIZER', 'HERBICIDE', 'FUNGICIDE', 'INSECTICIDE', 'SEED', 'EQUIPMENT');

-- CreateEnum
CREATE TYPE "RegulatoryStatus" AS ENUM ('APPROVED', 'PENDING', 'RESTRICTED', 'BANNED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "ApplicationMethod" AS ENUM ('SPRAY', 'GRANULAR', 'LIQUID', 'POWDER', 'INJECTION', 'BROADCAST', 'FOLIAR');

-- CreateEnum
CREATE TYPE "ToxicityLevel" AS ENUM ('LOW', 'MODERATE', 'HIGH', 'EXTREMELY_HIGH');

-- CreateEnum
CREATE TYPE "CropType" AS ENUM ('CEREALS', 'VEGETABLES', 'FRUITS', 'LEGUMES', 'OILSEEDS', 'COTTON', 'SUGARCANE', 'SPICES', 'FLOWERS', 'FODDER');

-- AlterTable
ALTER TABLE "customers" ADD COLUMN     "farmLocation" TEXT,
ADD COLUMN     "farmSize" DECIMAL(10,2),
ADD COLUMN     "farmingType" TEXT,
ADD COLUMN     "licenseExpiry" TIMESTAMP(3),
ADD COLUMN     "licenseNumber" TEXT,
ADD COLUMN     "primaryCrops" "CropType"[];

-- AlterTable
ALTER TABLE "products" ADD COLUMN     "activeIngredients" JSONB,
ADD COLUMN     "antidoteInfo" TEXT,
ADD COLUMN     "applicationMethod" "ApplicationMethod",
ADD COLUMN     "applicationRate" TEXT,
ADD COLUMN     "batchNumber" TEXT,
ADD COLUMN     "expiryDate" TIMESTAMP(3),
ADD COLUMN     "manufacturingDate" TIMESTAMP(3),
ADD COLUMN     "mrp" DECIMAL(10,2),
ADD COLUMN     "prehiInterval" INTEGER,
ADD COLUMN     "productType" "ProductType" NOT NULL DEFAULT 'GENERAL',
ADD COLUMN     "reentryInterval" INTEGER,
ADD COLUMN     "registrationNumber" TEXT,
ADD COLUMN     "regulatoryStatus" "RegulatoryStatus",
ADD COLUMN     "safetyWarnings" TEXT,
ADD COLUMN     "storageConditions" TEXT,
ADD COLUMN     "targetCrops" "CropType"[],
ADD COLUMN     "toxicityLevel" "ToxicityLevel",
ADD COLUMN     "wholesalePrice" DECIMAL(10,2);

-- CreateTable
CREATE TABLE "safety_data_sheets" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "documentUrl" TEXT,
    "hazardSymbols" TEXT[],
    "firstAidMeasures" TEXT,
    "fireFightingMeasures" TEXT,
    "accidentalRelease" TEXT,
    "handlingStorage" TEXT,
    "exposureControls" TEXT,
    "physicalProperties" JSONB,
    "stabilityReactivity" TEXT,
    "toxicologicalInfo" TEXT,
    "ecologicalInfo" TEXT,
    "disposalInfo" TEXT,
    "transportInfo" TEXT,
    "regulatoryInfo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "safety_data_sheets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "compliance_records" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "regulatoryBody" TEXT NOT NULL,
    "certificateNumber" TEXT,
    "issueDate" TIMESTAMP(3) NOT NULL,
    "expiryDate" TIMESTAMP(3),
    "status" "RegulatoryStatus" NOT NULL,
    "documentUrl" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "compliance_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "weather_data" (
    "id" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "temperature" DECIMAL(5,2) NOT NULL,
    "humidity" DECIMAL(5,2) NOT NULL,
    "rainfall" DECIMAL(8,2) NOT NULL,
    "windSpeed" DECIMAL(5,2),
    "pressure" DECIMAL(8,2),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "weather_data_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crop_calendar" (
    "id" TEXT NOT NULL,
    "cropType" "CropType" NOT NULL,
    "region" TEXT NOT NULL,
    "plantingStart" TIMESTAMP(3) NOT NULL,
    "plantingEnd" TIMESTAMP(3) NOT NULL,
    "harvestStart" TIMESTAMP(3) NOT NULL,
    "harvestEnd" TIMESTAMP(3) NOT NULL,
    "peakSeason" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "crop_calendar_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "safety_data_sheets_productId_key" ON "safety_data_sheets"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "products_registrationNumber_key" ON "products"("registrationNumber");

-- AddForeignKey
ALTER TABLE "safety_data_sheets" ADD CONSTRAINT "safety_data_sheets_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "compliance_records" ADD CONSTRAINT "compliance_records_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;
