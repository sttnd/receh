import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const initialPengeluaran = [
  {
    keterangan: 'Belanja kebutuhan dapur',
    kategori: 'Makanan',
    posAnggaran: 'Pokok',
    sumberDana: 'Tunai',
    nominal: 85000,
    tanggal: '2026-11-20',
    createdAt: new Date('2026-11-20T08:00:00.000Z'),
  },
  {
    keterangan: 'Isi bensin motor',
    kategori: 'Transportasi',
    posAnggaran: 'Pokok',
    sumberDana: 'GoPay',
    nominal: 30000,
    tanggal: '2026-11-21',
    createdAt: new Date('2026-11-21T08:00:00.000Z'),
  },
  {
    keterangan: 'Bayar paket internet',
    kategori: 'Tagihan',
    posAnggaran: 'Pokok',
    sumberDana: 'Rekening Bank',
    nominal: 65000,
    tanggal: '2026-11-22',
    createdAt: new Date('2026-11-22T08:00:00.000Z'),
  },
  {
    keterangan: 'Kopi dan camilan',
    kategori: 'Hiburan',
    posAnggaran: 'Belanja',
    sumberDana: 'DANA',
    nominal: 28000,
    tanggal: '2026-11-22',
    createdAt: new Date('2026-11-22T10:00:00.000Z'),
  },
  {
    keterangan: 'Makan siang',
    kategori: 'Makanan',
    posAnggaran: 'Pokok',
    sumberDana: 'Tunai',
    nominal: 22000,
    tanggal: '2026-11-23',
    createdAt: new Date('2026-11-23T05:00:00.000Z'),
  },
];

async function main() {
  const existingCount = await prisma.pengeluaran.count();
  if (existingCount === 0) {
    await prisma.pengeluaran.createMany({
      data: initialPengeluaran,
    });
    console.log(`Seed selesai: ${initialPengeluaran.length} data pengeluaran ditambahkan.`);
  } else {
    console.log(`Seed dilewati: sudah ada ${existingCount} data pengeluaran.`);
  }
}

main()
  .catch((error) => {
    console.error('Gagal menjalankan seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
