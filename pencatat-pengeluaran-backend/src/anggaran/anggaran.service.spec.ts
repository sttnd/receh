import { BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AnggaranService } from './anggaran.service';

describe('AnggaranService', () => {
  let service: AnggaranService;
  let prismaMock: {
    anggaran: {
      findUnique: jest.Mock;
      upsert: jest.Mock;
    };
  };

  beforeEach(() => {
    prismaMock = {
      anggaran: {
        findUnique: jest.fn(),
        upsert: jest.fn(),
      },
    };

    service = new AnggaranService(prismaMock as unknown as PrismaService);
  });

  it('mengembalikan status belum dikonfigurasi jika anggaran bulan tidak ditemukan', async () => {
    prismaMock.anggaran.findUnique.mockResolvedValue(null);

    const result = await service.findOne('2026-11');

    expect(result).toEqual({ bulan: '2026-11', configured: false });
  });

  it('menyimpan dan mengambil anggaran bulanan', async () => {
    const record = {
      id: 1,
      bulan: '2026-11',
      totalBulanan: 5000000,
      pokok: 3000000,
      nabung: 1250000,
      belanja: 750000,
      updatedAt: new Date('2026-11-01T00:00:00.000Z'),
    };
    prismaMock.anggaran.upsert.mockResolvedValue(record);
    prismaMock.anggaran.findUnique.mockResolvedValue(record);

    const saved = await service.save('2026-11', {
      totalBulanan: 5000000,
      pokok: 3000000,
      nabung: 1250000,
      belanja: 750000,
    });

    expect(saved.bulan).toBe('2026-11');
    const fetched = await service.findOne('2026-11');
    expect('totalBulanan' in fetched && fetched.totalBulanan).toBe(5000000);
  });

  it('menolak alokasi yang tidak sama dengan uang bulanan', async () => {
    await expect(
      service.save('2026-11', {
        totalBulanan: 5000000,
        pokok: 3000000,
        nabung: 1000000,
        belanja: 500000,
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('menolak format bulan yang tidak valid', async () => {
    await expect(service.findOne('November-2026')).rejects.toThrow(
      BadRequestException,
    );
  });
});
