import { IsIn, IsOptional, IsString, Matches } from 'class-validator';
import {
  KATEGORI_PENGELUARAN,
  KategoriPengeluaran,
  POS_ANGGARAN,
  PosAnggaran,
  SUMBER_DANA,
  SumberDana,
} from '../entities/pengeluaran.entity';

export class FilterPengeluaranDto {
  @IsOptional()
  @IsIn([...KATEGORI_PENGELUARAN], {
    message: 'Kategori pengeluaran tidak valid.',
  })
  kategori?: KategoriPengeluaran;

  @IsOptional()
  @IsIn([...POS_ANGGARAN], {
    message: 'Pos anggaran harus Pokok, Nabung, atau Belanja.',
  })
  posAnggaran?: PosAnggaran;

  @IsOptional()
  @IsIn([...SUMBER_DANA], {
    message: 'Sumber dana tidak valid.',
  })
  sumberDana?: SumberDana;

  @IsOptional()
  @Matches(/^\d{4}-(0[1-9]|1[0-2])$/, {
    message: 'Format bulan harus YYYY-MM, contoh 2026-11.',
  })
  bulan?: string;

  @IsOptional()
  @IsString({ message: 'Kata kunci pencarian harus berupa teks.' })
  search?: string;
}
