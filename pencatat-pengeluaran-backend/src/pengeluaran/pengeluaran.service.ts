import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Pengeluaran, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePengeluaranDto } from './dto/create-pengeluaran.dto';
import { FilterPengeluaranDto } from './dto/filter-pengeluaran.dto';
import { UpdatePengeluaranDto } from './dto/update-pengeluaran.dto';

@Injectable()
export class PengeluaranService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filter?: FilterPengeluaranDto): Promise<Pengeluaran[]> {
    return this.prisma.pengeluaran.findMany({
      where: this.buildWhereClause(filter),
      orderBy: [{ tanggal: 'desc' }, { id: 'desc' }],
    });
  }

  async getStatistik(filter?: FilterPengeluaranDto) {
    const where = this.buildWhereClause(filter);

    const [totalTransaksi, aggregate, perKategori, perPosAnggaran] =
      await Promise.all([
        this.prisma.pengeluaran.count({ where }),
        this.prisma.pengeluaran.aggregate({
          where,
          _sum: { nominal: true },
          _avg: { nominal: true },
          _max: { nominal: true },
          _min: { nominal: true },
        }),
        this.prisma.pengeluaran.groupBy({
          by: ['kategori'],
          where,
          _count: { _all: true },
          _sum: { nominal: true },
          orderBy: { _sum: { nominal: 'desc' } },
        }),
        this.prisma.pengeluaran.groupBy({
          by: ['posAnggaran'],
          where,
          _count: { _all: true },
          _sum: { nominal: true },
          orderBy: { _sum: { nominal: 'desc' } },
        }),
      ]);

    return {
      filter: filter ?? {},
      totalTransaksi,
      totalNominal: aggregate._sum.nominal ?? 0,
      rataRataNominal: aggregate._avg.nominal
        ? Math.round(aggregate._avg.nominal)
        : 0,
      nominalTertinggi: aggregate._max.nominal ?? 0,
      nominalTerendah: aggregate._min.nominal ?? 0,
      perKategori: perKategori.map((item) => ({
        kategori: item.kategori,
        jumlahTransaksi: item._count._all,
        totalNominal: item._sum.nominal ?? 0,
      })),
      perPosAnggaran: perPosAnggaran.map((item) => ({
        posAnggaran: item.posAnggaran,
        jumlahTransaksi: item._count._all,
        totalNominal: item._sum.nominal ?? 0,
      })),
    };
  }

  async findOne(id: number): Promise<Pengeluaran> {
    const pengeluaran = await this.prisma.pengeluaran.findUnique({
      where: { id },
    });

    if (!pengeluaran) {
      throw new NotFoundException(`Pengeluaran dengan ID ${id} tidak ditemukan.`);
    }

    return pengeluaran;
  }

  async create(dto: CreatePengeluaranDto): Promise<Pengeluaran> {
    const normalizedData = {
      ...dto,
      keterangan: dto.keterangan.trim(),
    };

    await this.ensureNotDuplicate(normalizedData);

    return this.prisma.pengeluaran.create({
      data: normalizedData,
    });
  }

  async update(id: number, dto: UpdatePengeluaranDto): Promise<Pengeluaran> {
    const existing = await this.findOne(id);
    const normalizedDto: UpdatePengeluaranDto = {
      ...dto,
      ...(dto.keterangan !== undefined
        ? { keterangan: dto.keterangan.trim() }
        : {}),
    };

    const merged = {
      ...existing,
      ...normalizedDto,
    };

    await this.ensureNotDuplicate(merged, id);

    return this.prisma.pengeluaran.update({
      where: { id },
      data: normalizedDto,
    });
  }

  async remove(id: number): Promise<Pengeluaran> {
    await this.findOne(id);

    return this.prisma.pengeluaran.delete({
      where: { id },
    });
  }

  private buildWhereClause(
    filter?: FilterPengeluaranDto,
  ): Prisma.PengeluaranWhereInput {
    if (!filter) {
      return {};
    }

    const where: Prisma.PengeluaranWhereInput = {};

    if (filter.kategori) {
      where.kategori = filter.kategori;
    }
    if (filter.posAnggaran) {
      where.posAnggaran = filter.posAnggaran;
    }
    if (filter.sumberDana) {
      where.sumberDana = filter.sumberDana;
    }
    if (filter.bulan) {
      where.tanggal = { startsWith: `${filter.bulan}-` };
    }
    if (filter.search?.trim()) {
      where.keterangan = {
        contains: filter.search.trim(),
        mode: 'insensitive',
      };
    }

    return where;
  }

  private async ensureNotDuplicate(
    candidate: Partial<Pengeluaran>,
    excludedId?: number,
  ): Promise<void> {
    const duplicate = await this.prisma.pengeluaran.findFirst({
      where: {
        ...(excludedId !== undefined ? { id: { not: excludedId } } : {}),
        keterangan: {
          equals: candidate.keterangan?.trim() ?? '',
          mode: 'insensitive',
        },
        kategori: candidate.kategori,
        posAnggaran: candidate.posAnggaran,
        sumberDana: candidate.sumberDana,
        nominal: candidate.nominal,
        tanggal: candidate.tanggal,
      },
      select: { id: true },
    });

    if (duplicate) {
      throw new ConflictException(
        'Transaksi dengan detail yang sama sudah ada pada tanggal tersebut.',
      );
    }
  }
}
