# Performance Testing Report — `uwais-telur-old` (v1.1.0)

Laporan ini mendokumentasikan hasil pengujian performa terukur pada versi web awal **Uwais Telur (`Node.js + Express + EJS + SQLite`)** menggunakan suite `scripts/benchmark.js` pada repositori publik [uwais-telur-old-pos](https://github.com/naufallariff/uwais-telur-old-pos) dengan database SQLite terisolasi.

---

## 1. Lingkungan & Dataset Uji

- **Tanggal Uji:** 2026-12-08
- **Runtime:** `Node.js v26.14.0` (`win32 x64`)
- **Hardware:** `Windows x64` (12 logical cores)
- **Skala Dataset Sintetis (Setara benchmark `seed_service.rs` di v2.x):**
  - `250` Pelanggan (`customers`)
  - `30` Supplier (`suppliers`)
  - `50` Jenis Barang (`items`)
  - `1.200` Transaksi Penjualan (`sales_transactions` + `1.200` baris `sales_orders` + pembayaran)
  - `350` Transaksi Pembelian (`purchase_transactions` + `350` baris `purchase_orders`)

---

## 2. Hasil Startup & Seeding

| Metrik | Hasil Terukur | Catatan |
| :--- | :---: | :--- |
| **Seed 1.880+ baris relasional** (1 transaksi SQL) | **490,89 ms** | Menyisipkan master + 1.200 sales + 350 purchases |
| **App & DB Cold Bootstrap** (`require('./app')` + SQLite open) | **1.681,64 ms** | Termasuk loading Express, Helmet, EJS, ExcelJS, PDFKit |

---

## 3. Hasil Benchmark Kueri SQLite (`25 iterasi / kueri`)

| Kueri Model | Min (ms) | Avg (ms) | p50 (ms) | p95 (ms) | Max (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `sales_list_page_25` (`LIMIT 25 OFFSET 0`) | 12,96 | **13,62** | 13,60 | 14,15 | 16,36 |
| `sales_count_all` (`COUNT(*)` + 8 kondisi `LIKE`) | 1,29 | **1,66** | 1,61 | 2,05 | 2,21 |
| `sales_search_lunas_25` (Filter kata kunci `"lunas"`) | 14,67 | **17,26** | 17,03 | 19,21 | 19,74 |
| `sales_detail_single` (Header + Orders + Payments + Sum) | 3,14 | **4,09** | 4,15 | 4,74 | 5,29 |
| `purchases_list_page_25` (`LIMIT 25 OFFSET 0`) | 1,45 | **2,05** | 1,96 | 2,72 | 3,06 |
| `items_paginated_25` (`LIMIT 25 OFFSET 0`) | 0,77 | **1,18** | 1,14 | 1,90 | 1,96 |

> **Observasi Kueri:** `sales_list_page_25` (~13,62 ms) memakan waktu **6,6× lebih lambat** dibanding `purchases_list_page_25` (2,05 ms) karena `sales_transactions` memiliki 1.200 baris + 1.200 baris pembayaran yang dihitung ulang tiap baris melalui *correlated subquery* `COALESCE((SELECT SUM(sp.payment_amount) ...))` tanpa indeks pada `sales_payments(sales_transaction_id)`, serta pengurutan menggunakan parsing string `ORDER BY datetime(substr(...)) DESC` sehingga SQLite melakukan *full scan + temp B-tree sort*.

---

## 4. Hasil Benchmark Endpoint HTTP (Express + EJS SSR)

| Endpoint | Req / Concurrency | RPS (req/s) | Avg (ms) | p50 (ms) | p95 (ms) | Avg Payload | Errors |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `GET /login` (EJS statis) | 100 / 10 | **261,29** | 37,49 | 35,74 | 49,48 | 5,16 KB | 0 |
| `GET /` (Index Penjualan SSR) | 100 / 10 | **55,10** | 177,39 | 170,46 | 239,58 | 33,54 KB | 0 |
| `GET /data?limit=25&page=1` (AJAX Table Partial) | 150 / 15 | **37,90** | 394,70 | 386,87 | 449,14 | 49,49 KB | 0 |
| `GET /api` (`LIMIT 1000` JSON + Subquery) | 60 / 10 | **7,11** | **1.402,82** | 1.395,65 | 1.442,43 | 241,08 KB | 0 |
| `GET /details/SELL0001020525` (Detail + Items) | 100 / 10 | **155,00** | 63,06 | 60,07 | 91,28 | 41,25 KB | 0 |
| `GET /backup` (Export `.xlsx` 1.200 transaksi) | 15 / 3 | **5,00** | **600,18** | 576,64 | 716,78 | 121,96 KB | 0 |
| `GET /nota-preview/:id` (PDFKit A4 Nota) | 20 / 5 | **135,16** | 36,26 | 14,32 | 106,39 | 19,53 KB | 0 |

### Memory Footprint (Setelah Beban Uji)
- **RSS (Resident Set Size):** `405,59 MB`
- **Heap Used:** `247,24 MB`
- **Heap Total:** `308,57 MB`

---

## 5. Analisis Bottleneck & Solusi pada Arsitektur v2.x (Tauri + Rust + React)

Angka benchmark v1.x di atas menjelaskan secara objektif alasan perombakan arsitektur ke **v2.x (`uwais-telur`)**:

1. **Bottleneck `GET /api` (`1.402,82 ms` / `7,11 req/s`):**
   - Pada v1.x, endpoint `/api` mengambil hingga `1.000` baris dengan *correlated subquery* berulang dan `LIKE '%...%'` pada 8 kolom tanpa indeks.
   - **Solusi di v2.x:** Menghapus seluruh endpoint `list_all_*` (*zero unbounded `getAll`*), menyimpan kolom `paid_amount` terdenormalisasi secara atomik, memakai format ISO `YYYY-MM-DD HH:MM:SS` yang terindeks (**14+ composite indexes**), dan menggunakan paginasi SQL murni via `rusqlite`.
2. **Bottleneck SSR HTML & Event Loop (`394,70 ms` pada `/data?limit=25`):**
   - Pada v1.x, server Node.js merender ulang template HTML EJS per permintaan AJAX sekaligus menjalankan *query* SQL di thread event loop yang sama.
   - **Solusi di v2.x:** UI dirender di sisi klien oleh **React 19**, sementara Rust hanya mengirim DTO JSON ringan melalui Tauri IPC dan membungkus operasi DB/Excel berat di `tokio::task::spawn_blocking` agar UI tidak pernah *freeze*.
3. **Konsumsi Memori & Ketergantungan Browser:**
   - Server Node.js v1.x sendiri membutuhkan **405,59 MB RSS** saat beban uji (belum termasuk tab browser Chromium untuk menjalankan aplikasinya), dan `express-session` default menggunakan `MemoryStore` yang terus menumpuk di RAM.
   - **Solusi di v2.x:** Aplikasi desktop native Rust + WebView2 tanpa daemon web terpisah dan tanpa `MemoryStore`.
4. **Cetak Nota (`PDFKit` vs Raw `ESC/P`):**
   - Meski `/nota-preview` cepat saat file PDF sudah ter-cache di `temp/` (`p50 = 14,32 ms`), request awal pembuatan PDF (`p95 = 106,39 ms`) ditambah rasterisasi cetak lewat `pdf-to-printer` tetap lambat dan buram pada printer dot-matrix **EPSON LX-310**.
   - **Solusi di v2.x:** Mengirim byte **ESC/P** mentah langsung ke Windows Print Spooler (`winspool.drv`).

*(Catatan kejujuran data: Unit test benchmark `test_large_scale_seed_and_query_performance` pada `uwais-telur` Rust tidak dijalankan pada sesi audit ini karena keterbatasan akses environment `rustup` di luar sandbox; perbandingan di atas memadukan metrik terukur langsung pada `uwais-telur-old` dengan spesifikasi arsitektur terverifikasi dari codebase `uwais-telur`.)*

---

## Cara Mengulang Pengujian Ini

```bash
git clone https://github.com/naufallariff/uwais-telur-old-pos.git
cd uwais-telur-old-pos
npm run bench
```

Raw output JSON dari pengujian sesi ini tersimpan di [`benchmarks/uwais-telur-old-benchmark.json`](benchmarks/uwais-telur-old-benchmark.json).
