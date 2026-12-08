import { BadRequestException, Injectable } from '@nestjs/common';
import { Anggaran } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { SimpanAnggaranDto } from './dto/simpan-anggaran.dto';

@Injectable()
export class AnggaranService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(
    bulan: string,
  ): Promise<Anggaran | { bulan: string; configured: false }> {
    this.validateMonth(bulan);

    const anggaran = await this.prisma.anggaran.findUnique({
      where: { bulan },
    });

    return anggaran ?? { bulan, configured: false };
  }

  async save(bulan: string, dto: SimpanAnggaranDto): Promise<Anggaran> {
    this.validateMonth(bulan);

    const totalAlokasi = dto.pokok + dto.nabung + dto.belanja;
    if (totalAlokasi !== dto.totalBulanan) {
      throw new BadRequestException(
        'Jumlah alokasi Pokok, Nabung, dan Belanja harus sama dengan uang bulanan.',
      );
    }

    return this.prisma.anggaran.upsert({
      where: { bulan },
      update: {
        totalBulanan: dto.totalBulanan,
        pokok: dto.pokok,
        nabung: dto.nabung,
        belanja: dto.belanja,
      },
      create: {
        bulan,
        totalBulanan: dto.totalBulanan,
        pokok: dto.pokok,
        nabung: dto.nabung,
        belanja: dto.belanja,
      },
    });
  }

  private validateMonth(bulan: string): void {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(bulan)) {
      throw new BadRequestException('Format bulan harus YYYY-MM, contoh 2026-11.');
    }
  }
}
