# Receh

Receh adalah aplikasi pengelolaan uang bulanan dan pencatatan pengeluaran. Aplikasi membantu pengguna membagi uang bulanan ke tiga pos, memantau penggunaan dana, dan mencatat transaksi harian. Memiliki fitur utama seperti dashboard bulanan, tiga pos anggaran, sistem anggaran berjenjang, CRUD transaksi, pencarian dan filter, serta statistik pengeluaran yang tersimpan permanen di PostgreSQL menggunakan Prisma ORM.

## Struktur Repository

```text
receh/
├── pencatat-pengeluaran-frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
├── pencatat-pengeluaran-backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── rest-client/
│   └── src/
│       ├── anggaran/
│       ├── pengeluaran/
│       ├── prisma/
│       ├── app.module.ts
│       └── main.ts
└── docs/
    ├── screenshots-tugas09/
    └── screenshots-tugas10/
```

## Teknologi

- Frontend: React 19 dan Vite
- Backend: NestJS 11 dan TypeScript
- Database: PostgreSQL
- ORM: Prisma (`prisma` & `@prisma/client`)
- Validasi: `class-validator` dan `class-transformer`
- API: REST API dengan JSON
- Pengujian API: REST Client untuk Visual Studio Code

## Struktur Data

### 1. Model `Pengeluaran`

| Field | Tipe | Keterangan |
|---|---|---|
| `id` | Int | Primary key auto-increment |
| `keterangan` | String | Deskripsi transaksi (maks. 100 karakter) |
| `kategori` | String | Makanan, Transportasi, Pendidikan, Tagihan, Kesehatan, Hiburan, Belanja, atau Lainnya |
| `posAnggaran` | String | Pokok, Nabung, atau Belanja |
| `sumberDana` | String | Tunai, Rekening Bank, GoPay, DANA, OVO, ShopeePay, Kartu Debit, Kartu Kredit, atau Lainnya |
| `nominal` | Float | Nominal pengeluaran |
| `tanggal` | String | Tanggal transaksi dengan format `YYYY-MM-DD` |
| `createdAt` | DateTime | Waktu data dibuat |

`posAnggaran` dan `sumberDana` memiliki fungsi berbeda. `posAnggaran` menentukan alokasi uang yang digunakan dalam sistem anggaran berjenjang. `sumberDana` mencatat media penyimpanan atau metode pembayaran transaksi.

### 2. Model `Anggaran`

| Field | Tipe | Keterangan |
|---|---|---|
| `id` | Int | Primary key auto-increment |
| `bulan` | String | Bulan anggaran unik format `YYYY-MM` |
| `totalBulanan` | Int | Total uang bulanan |
| `pokok` | Int | Alokasi pos Pokok |
| `nabung` | Int | Alokasi pos Nabung |
| `belanja` | Int | Alokasi pos Belanja |
| `updatedAt` | DateTime | Waktu pembaruan terakhir |

## Cara Menjalankan Proyek

### 1. Backend (NestJS + PostgreSQL + Prisma)

1. Pastikan server PostgreSQL lokal berjalan (misalnya di `localhost:5432`).
2. Masuk ke folder backend dan salin `.env.example` menjadi `.env`:

```bash
cd pencatat-pengeluaran-backend
cp .env.example .env
```

3. Sesuaikan `DATABASE_URL` pada `.env` dengan kredensial PostgreSQL lokal Anda.
4. Instal dependensi, jalankan migrasi, dan isi data awal (seed):

```bash
npm install
npx prisma migrate dev
npm run prisma:seed
```

5. Jalankan server backend:

```bash
npm run start:dev
```

Backend berjalan pada `http://localhost:3000`.

### 2. Frontend (React + Vite)

```bash
cd pencatat-pengeluaran-frontend
npm install
npm run dev
```

Frontend berjalan pada `http://localhost:5173`.

## Endpoint REST API

Base URL: `http://localhost:3000`

| Method | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/` | Cek status backend |
| `GET` | `/pengeluaran` | Mengambil seluruh transaksi (mendukung query filter `kategori`, `posAnggaran`, `sumberDana`, `bulan`, `search`) |
| `GET` | `/pengeluaran/statistik` | Statistik pengeluaran (`count`, total, rata-rata, min/max, serta rekap `perKategori` dan `perPosAnggaran`) |
| `GET` | `/pengeluaran/:id` | Mengambil detail satu transaksi |
| `POST` | `/pengeluaran` | Menambahkan transaksi baru |
| `PATCH` | `/pengeluaran/:id` | Mengubah transaksi berdasarkan ID |
| `DELETE` | `/pengeluaran/:id` | Menghapus transaksi berdasarkan ID |
| `GET` | `/anggaran/:bulan` | Mengambil anggaran bulanan (`YYYY-MM`) |
| `PUT` | `/anggaran/:bulan` | Menyimpan atau memperbarui anggaran bulanan |

## Dokumentasi & Screenshot

- Dokumentasi Pekan 9 (REST API In-Memory): [docs/screenshots-tugas09](docs/screenshots-tugas09/README.md)
- Dokumentasi Pekan 10 (PostgreSQL + Prisma ORM): [docs/screenshots-tugas10](docs/screenshots-tugas10/README.md)


### 2. Model `Anggaran`

| Field | Tipe | Keterangan |
|---|---|---|
| `id` | Int | Primary key auto-increment |
| `bulan` | String | Bulan anggaran unik format `YYYY-MM` |
| `totalBulanan` | Int | Total uang bulanan |
| `pokok` | Int | Alokasi pos Pokok |
| `nabung` | Int | Alokasi pos Nabung |
| `belanja` | Int | Alokasi pos Belanja |
| `updatedAt` | DateTime | Waktu pembaruan terakhir |

## Cara Menjalankan Proyek

### 1. Backend (NestJS + PostgreSQL + Prisma)

1. Pastikan server PostgreSQL lokal berjalan (misalnya di `localhost:5432`).
2. Masuk ke folder backend dan salin `.env.example` menjadi `.env`:

```bash
cd pencatat-pengeluaran-backend
cp .env.example .env
```

3. Sesuaikan `DATABASE_URL` pada `.env` dengan kredensial PostgreSQL lokal Anda.
4. Instal dependensi, jalankan migrasi, dan isi data awal (seed):

```bash
npm install
npx prisma migrate dev
npm run prisma:seed
```

5. Jalankan server backend:

```bash
npm run start:dev
```

Backend berjalan pada `http://localhost:3000`.

### 2. Frontend (React + Vite)

```bash
cd pencatat-pengeluaran-frontend
npm install
npm run dev
```

Frontend berjalan pada `http://localhost:5173`.

## Endpoint REST API

Base URL: `http://localhost:3000`

| Method | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/` | Cek status backend |
| `GET` | `/pengeluaran` | Mengambil seluruh transaksi (mendukung query filter `kategori`, `posAnggaran`, `sumberDana`, `bulan`, `search`) |
| `GET` | `/pengeluaran/statistik` | Statistik pengeluaran (`count`, total, rata-rata, min/max, serta rekap `perKategori` dan `perPosAnggaran`) |
| `GET` | `/pengeluaran/:id` | Mengambil detail satu transaksi |
| `POST` | `/pengeluaran` | Menambahkan transaksi baru |
| `PATCH` | `/pengeluaran/:id` | Mengubah transaksi berdasarkan ID |
| `DELETE` | `/pengeluaran/:id` | Menghapus transaksi berdasarkan ID |
| `GET` | `/anggaran/:bulan` | Mengambil anggaran bulanan (`YYYY-MM`) |
| `PUT` | `/anggaran/:bulan` | Menyimpan atau memperbarui anggaran bulanan |

## Dokumentasi & Screenshot

- Dokumentasi Pekan 9 (REST API In-Memory): [docs/screenshots-tugas09](docs/screenshots-tugas09/README.md)
- Dokumentasi Pekan 10 (PostgreSQL + Prisma ORM): [docs/screenshots-tugas10](docs/screenshots-tugas10/README.md)