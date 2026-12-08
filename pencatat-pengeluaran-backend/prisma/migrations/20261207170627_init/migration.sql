-- CreateTable
CREATE TABLE "Pengeluaran" (
    "id" SERIAL NOT NULL,
    "keterangan" VARCHAR(100) NOT NULL,
    "kategori" VARCHAR(50) NOT NULL,
    "posAnggaran" VARCHAR(30) NOT NULL,
    "sumberDana" VARCHAR(50) NOT NULL,
    "nominal" DOUBLE PRECISION NOT NULL,
    "tanggal" VARCHAR(10) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Pengeluaran_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Anggaran" (
    "id" SERIAL NOT NULL,
    "bulan" VARCHAR(7) NOT NULL,
    "totalBulanan" INTEGER NOT NULL,
    "pokok" INTEGER NOT NULL,
    "nabung" INTEGER NOT NULL,
    "belanja" INTEGER NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Anggaran_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Anggaran_bulan_key" ON "Anggaran"("bulan");
