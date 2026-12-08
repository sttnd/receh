import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AnggaranModule } from './anggaran/anggaran.module';
import { PengeluaranModule } from './pengeluaran/pengeluaran.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, PengeluaranModule, AnggaranModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
