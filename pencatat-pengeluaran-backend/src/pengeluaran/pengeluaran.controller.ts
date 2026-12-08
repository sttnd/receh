import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreatePengeluaranDto } from './dto/create-pengeluaran.dto';
import { FilterPengeluaranDto } from './dto/filter-pengeluaran.dto';
import { UpdatePengeluaranDto } from './dto/update-pengeluaran.dto';
import { PengeluaranService } from './pengeluaran.service';

@Controller('pengeluaran')
export class PengeluaranController {
  // Dependency Injection: service disediakan oleh PengeluaranModule.
  constructor(private readonly pengeluaranService: PengeluaranService) {}

  @Post()
  create(@Body() createPengeluaranDto: CreatePengeluaranDto) {
    return this.pengeluaranService.create(createPengeluaranDto);
  }

  @Get()
  findAll(@Query() filter: FilterPengeluaranDto) {
    return this.pengeluaranService.findAll(filter);
  }

  @Get('statistik')
  getStatistik(@Query() filter: FilterPengeluaranDto) {
    return this.pengeluaranService.getStatistik(filter);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.pengeluaranService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePengeluaranDto: UpdatePengeluaranDto,
  ) {
    return this.pengeluaranService.update(id, updatePengeluaranDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.pengeluaranService.remove(id);
  }
}
