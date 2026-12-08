import { ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePengeluaranDto } from './dto/create-pengeluaran.dto';
import { PengeluaranService } from './pengeluaran.service';

describe('PengeluaranService', () => {
  let service: PengeluaranService;
  let prismaMock: {
    pengeluaran: {
      findMany: jest.Mock;
      findUnique: jest.Mock;
      findFirst: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
      count: jest.Mock;
      aggregate: jest.Mock;
      groupBy: jest.Mock;
    };
  };

  const sampleList = [
    {
      id: 1,
      keterangan: 'Belanja kebutuhan dapur',
      kategori: 'Makanan',
      posAnggaran: 'Pokok',
      sumberDana: 'Tunai',
      nominal: 85000,
      tanggal: '2026-11-20',
      createdAt: new Date('2026-11-20T08:00:00.000Z'),
    },
  ];

  const transaksiBaru: CreatePengeluaranDto = {
    keterangan: 'Membeli buku catatan',
    kategori: 'Pendidikan',
    posAnggaran: 'Pokok',
    sumberDana: 'Tunai',
    nominal: 22000,
    tanggal: '2026-11-23',
  };

  beforeEach(() => {
    prismaMock = {
      pengeluaran: {
        findMany: jest.fn().mockResolvedValue(sampleList),
        findUnique: jest.fn(),
        findFirst: jest.fn().mockResolvedValue(null),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
        count: jest.fn().mockResolvedValue(1),
        aggregate: jest.fn().mockResolvedValue({
          _sum: { nominal: 85000 },
          _avg: { nominal: 85000 },
          _max: { nominal: 85000 },
          _min: { nominal: 85000 },
        }),
        groupBy: jest.fn().mockResolvedValue([]),
      },
    };

    service = new PengeluaranService(prismaMock as unknown as PrismaService);
  });

  it('mengembalikan daftar transaksi dengan filter opsional', async () => {
    const result = await service.findAll({ kategori: 'Makanan', bulan: '2026-11' });

    expect(result).toEqual(sampleList);
    expect(prismaMock.pengeluaran.findMany).toHaveBeenCalledWith({
      where: {
        kategori: 'Makanan',
        tanggal: { startsWith: '2026-11-' },
      },
      orderBy: [{ tanggal: 'desc' }, { id: 'desc' }],
    });
  });

  it('menambahkan transaksi baru', async () => {
    const createdRecord = {
      id: 6,
      ...transaksiBaru,
      createdAt: new Date('2026-11-23T08:00:00.000Z'),
    };
    prismaMock.pengeluaran.create.mockResolvedValue(createdRecord);

    const result = await service.create(transaksiBaru);

    expect(result.id).toBe(6);
    expect(result.keterangan).toBe(transaksiBaru.keterangan);
    expect(prismaMock.pengeluaran.create).toHaveBeenCalledWith({
      data: transaksiBaru,
    });
  });

  it('menolak transaksi duplikat dengan ConflictException', async () => {
    prismaMock.pengeluaran.findFirst.mockResolvedValue({ id: 1 });

    await expect(
      service.create({
        keterangan: 'Belanja kebutuhan dapur',
        kategori: 'Makanan',
        posAnggaran: 'Pokok',
        sumberDana: 'Tunai',
        nominal: 85000,
        tanggal: '2026-11-20',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('mengembalikan NotFoundException jika ID tidak tersedia', async () => {
    prismaMock.pengeluaran.findUnique.mockResolvedValue(null);

    await expect(service.findOne(999999)).rejects.toThrow(NotFoundException);
  });

  it('mengubah transaksi berdasarkan ID', async () => {
    prismaMock.pengeluaran.findUnique.mockResolvedValue(sampleList[0]);
    prismaMock.pengeluaran.update.mockResolvedValue({
      ...sampleList[0],
      nominal: 17000,
    });

    const result = await service.update(1, { nominal: 17000 });

    expect(result.nominal).toBe(17000);
    expect(result.id).toBe(1);
    expect(prismaMock.pengeluaran.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { nominal: 17000 },
    });
  });

  it('menghapus transaksi berdasarkan ID', async () => {
    prismaMock.pengeluaran.findUnique.mockResolvedValue(sampleList[0]);
    prismaMock.pengeluaran.delete.mockResolvedValue(sampleList[0]);

    const result = await service.remove(1);

    expect(result.id).toBe(1);
    expect(prismaMock.pengeluaran.delete).toHaveBeenCalledWith({
      where: { id: 1 },
    });
  });

  it('menghitung statistik transaksi menggunakan count, aggregate, dan groupBy', async () => {
    prismaMock.pengeluaran.groupBy
      .mockResolvedValueOnce([
        {
          kategori: 'Makanan',
          _count: { _all: 1 },
          _sum: { nominal: 85000 },
        },
      ])
      .mockResolvedValueOnce([
        {
          posAnggaran: 'Pokok',
          _count: { _all: 1 },
          _sum: { nominal: 85000 },
        },
      ]);

    const result = await service.getStatistik({ bulan: '2026-11' });

    expect(result.totalTransaksi).toBe(1);
    expect(result.totalNominal).toBe(85000);
    expect(result.perKategori).toEqual([
      { kategori: 'Makanan', jumlahTransaksi: 1, totalNominal: 85000 },
    ]);
    expect(result.perPosAnggaran).toEqual([
      { posAnggaran: 'Pokok', jumlahTransaksi: 1, totalNominal: 85000 },
    ]);
  });
});
