# Perbandingan Head-to-Head: Uwais Telur `v1.1.0` vs `v2.0.0`

Laporan ini membandingkan secara objektif arsitektur, kualitas antarmuka, dan hasil benchmark terukur pada perangkat keras yang sama antara versi web awal **`uwais-telur-old` (`v1.1.0`: Node.js + Express + EJS + SQLite)** dan versi desktop hasil perombakan **`uwais-telur` (`v2.0.0`: Tauri v2 + Rust + React 19 + SQLite WAL)**.

Seluruh angka di bawah ini diambil langsung dari eksekusi nyata:
- Raw JSON `v1.1.0`: [`benchmarks/uwais-telur-old-benchmark.json`](benchmarks/uwais-telur-old-benchmark.json)
- Raw JSON `v2.0.0`: [`benchmarks/uwais-telur-v2-benchmark.json`](benchmarks/uwais-telur-v2-benchmark.json)

---

## 1. Lingkungan & Dataset Uji (Apples-to-Apples)

| Parameter | `v1.1.0` (`uwais-telur-old`) | `v2.0.0` (`uwais-telur`) |
| :--- | :--- | :--- |
| **Tanggal Uji** | 2026-12-08 | 2026-12-08 |
| **Hardware & OS** | `Windows x64` (12 logical cores) | `Windows x64` (12 logical cores) |
| **Runtime / Compiler** | `Node.js v26.14.0` (`sqlite3` + `Express 4` + `EJS`) | `rustc 1.100.1` (`--release`: `opt-level=3`, `LTO`, `strip=true`) |
| **Database Engine** | SQLite (disk-backed, default journal mode, tanpa composite index) | SQLite bundled (`rusqlite 0.32`, disk-backed, **WAL mode**, **19 indexes**) |
| **Dataset Master** | `250` customers, `30` suppliers, `50` items | `250` customers, `30` suppliers, `50` items |
| **Dataset Transaksi** | `1.200` sales (`1.200` baris order) + `350` purchases | `1.200` sales (`2.425` baris item) + `350` purchases (`701` baris item) + `1.395` payments + `300` expenses + `301` audit logs |
| **Total Baris Disisipkan** | ~`1.880+` baris relasional | ~`5.700+` baris relasional (ukuran DB terkonsolidasi `1,11 MB`) |
| **Automated Test Suite** | Jest: `8 passed, 0 failed` (`npm run lint`: 0 errors) | Cargo test: `15 passed, 0 failed` |

---

## 2. Perbandingan Arsitektur & Kapabilitas

| Dimensi | `v1.1.0` (Web Legacy — Non-Komersial) | `v2.0.0` (Desktop ERP — Produksi) |
| :--- | :--- | :--- |
| **Model Deployment** | Web server lokal (`node app.js` + buka browser manual) | Aplikasi desktop Windows terpadu (**`9,67 MB`** release `.exe`, offline-first, auto-updater tertandatangani) |
| **Arsitektur Kode** | MVC klasik (`routes -> controllers -> models`) | Layered Separation of Concerns (`commands -> services -> repositories -> db`) |
| **UI & Design System** | Template pihak ketiga **NiceAdmin (Bootstrap 5)** + EJS SSR + jQuery | Sistem desain orisinal **Modern Heritage v2.0** (React 19, Tailwind CSS v4, Light/Dark mode, i18n ID/EN) |
| **Keamanan & Akses** | `express-session` (`MemoryStore`), 1 role admin + proteksi superadmin ID | `bcrypt` hashing, *login rate limiter* (lockout 5 gagal), RBAC 3-level (`Superadmin`, `Owner`, `Cashier`), IDOR guard, strict CSP |
| **Integritas Transaksi** | Hitung pembayaran via *correlated subquery* saat baca | Kolom `paid_amount` terdenormalisasi atomik, *overpayment guard*, *negative-stock guard*, *Void* pembayaran beralasan wajib |
| **Modul Bisnis** | Penjualan, Pembelian, Stok, Pelanggan, Supplier, Admin | Semua modul v1 + **Dashboard Arus Kas & Neraca Mikro**, **Multi-UOM**, **AR/AP Aging & Limit Kredit**, **Kurir**, **Biaya Operasional**, **Stock Opname**, **Audit Trail**, **Visual Receipt Designer** |
| **Cetak Nota Dot-Matrix** | `PDFKit` (render A4 PDF ke `temp/`) -> rasterisasi `pdf-to-printer` | Raw byte **ESC/P** langsung ke Windows Print Spooler (`winspool.drv`) untuk **EPSON LX-310** & Thermal 58/80mm |
| **Cadangan Data** | Export Excel manual 1-sheet (`GET /backup`) | Export Excel **5-sheet** (`rust_xlsxwriter`) + backup SQLite atomik **`VACUUM INTO`** (manual & otomatis harian, retensi 7 hari) |

---

## 3. Benchmark Startup, Seeding & Distribusi

| Metrik | `v1.1.0` (Node.js) | `v2.0.0` (Rust Release) | Selisih / Percepatan |
| :--- | :---: | :---: | :---: |
| **Cold Bootstrap / DB Open + Migrations** | `1.681,64 ms` | **`121,70 ms`** *(+ `221,94 ms` bcrypt akun awal first-run saja)* | **13,8x lebih cepat** (regular boot) |
| **Seed Dataset Skala Penuh (1 transaksi SQL)** | `490,89 ms` (~1.880 baris) | **`28,00 ms`** (`34,75 ms` wall; ~5.700 baris) | **14,1x - 17,5x lebih cepat** (untuk ~3x jumlah baris) |
| **Ukuran Executable / Runtime** | Membutuhkan instalasi Node.js + `node_modules` + browser | **`9,67 MB`** (`10.144.768 bytes`) single stripped `.exe` (menggunakan WebView2 bawaan Windows) | Tanpa instalasi runtime Node.js |

---

## 4. Benchmark Kueri SQLite (`25 iterasi / kueri`)

| Kueri | `v1.1.0` Avg (ms) | `v1.1.0` p95 (ms) | `v2.0.0` Avg (ms) | `v2.0.0` p95 (ms) | Percepatan (Avg) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`sales_list_page_25`** (`LIMIT 25`) | `13,62` | `14,15` | **`0,686`** | **`0,739`** | **19,9x lebih cepat** |
| **`sales_search_lunas_25`** (Filter `"Lunas"`) | `17,26` | `19,21` | **`0,781`** | **`0,880`** | **22,1x lebih cepat** |
| **`sales_detail_single`** (Header + Items + Payments) | `4,09` | `4,74` | **`0,109`** | **`0,117`** | **37,5x lebih cepat** |
| **`purchases_list_page_25`** (`LIMIT 25`) | `2,05` | `2,72` | **`0,278`** | **`0,286`** | **7,4x lebih cepat** |
| **`items_paginated_25`** (`LIMIT 25`) | `1,18` | `1,90` | **`0,158`** | **`0,171`** | **7,5x lebih cepat** |
| **`customers_paginated_25`** *(v2)* | - | - | **`0,131`** | **`0,134`** | Terukur di v2 |
| **`audit_logs_page_25`** *(v2)* | - | - | **`0,074`** | **`0,076`** | Terukur di v2 |
| **`sales_search_keyword_25`** (`"Berkah"`) *(v2)* | - | - | **`3,178`** | **`3,354`** | Pencarian lintas 6 kolom |
| **`dashboard_get_summary`** *(v2 — agregasi penuh)* | - | - | **`5,624`** | **`5,935`** | 26+ metrik + chart + aging < 6 ms |

### Mengapa Perbedaan Kueri Sangat Signifikan?
1. **Penghapusan *Correlated Subquery*:** Pada `v1.1.0`, setiap baris daftar penjualan menghitung ulang `SUM(payment_amount)` lewat subquery tanpa indeks FK. Pada `v2.0.0`, `paid_amount` diperbarui secara atomik di dalam transaksi SQL saat pembayaran masuk atau di-VOID.
2. **Timestamp ISO-8601 + 19 Indeks:** `v1.1.0` mengurutkan string `DD-MM-YYYY HH:MM:SS` via fungsi `datetime(substr(...))` yang memaksa *full table scan* + *temp B-tree sort*. `v2.0.0` menyimpan `YYYY-MM-DD HH:MM:SS` dengan indeks `idx_sales_invoices_issued (issued_at DESC)`.
3. **Native FFI tanpa Overhead Event Loop:** `rusqlite` mengeksekusi C API SQLite langsung secara sinkron di thread worker (`tokio::task::spawn_blocking`) tanpa marshaling objek V8 JavaScript per baris.

---

## 5. Benchmark Operasi Berat, Payload & Memori

| Operasi / Metrik | `v1.1.0` (Node.js + Express + EJS) | `v2.0.0` (Rust + Tauri IPC) | Perbandingan Nyata |
| :--- | :--- | :--- | :--- |
| **Muat Tabel 25 Penjualan (End-to-End)** | `GET /data?limit=25`: **`394,70 ms`** avg (`49,49 KB` HTML SSR, concurrency 15) | `list_sales` + JSON IPC: **`0,690 ms`** avg (`7,00 KB` JSON) | **~572x lebih cepat** (backend+serialize), payload **7,1x lebih kecil** |
| **Endpoint Berat / Ringkasan Utama** | `GET /api` (`LIMIT 1000` JSON + subquery): **`1.402,82 ms`** avg (`241,08 KB`, `7,11 req/s`) | `get_dashboard_summary` + JSON IPC: **`5,681 ms`** avg (`36,08 KB`, 26 metrik+chart+aging) | **~247x lebih cepat**, zero unbounded `getAll` |
| **Export Excel (`.xlsx`, 1.200 sales)** | `GET /backup` (`ExcelJS`, **1 sheet**): **`600,18 ms`** avg (`121,96 KB`) | `export_xlsx_5_sheets` (`rust_xlsxwriter`, **5 sheets**: Ringkasan, 1.200 Sales, 350 PO, 300 Expenses, 50 Items): **`28,05 ms`** avg (`75,80 KB`) | **21,4x lebih cepat** meski mengekspor **5x lebih banyak sheet** |
| **Pembuatan Nota Siap Cetak** | `GET /nota-preview/:id` (`PDFKit` A4 PDF): **`36,26 ms`** avg (`106,39 ms` p95, `19,53 KB` PDF) | `receipt_escp_wartel4` (raw ESC/P 48-col EPSON LX-310): **`0,014 ms`** avg (`0,015 ms` p95, **`988 bytes`**) | **~2.590x lebih cepat**, payload **~20x lebih kecil**, cetak dot-matrix tajam native |
| **Atomic SQLite Backup (`VACUUM INTO`)** | Tidak tersedia | **`10,73 ms`** avg (`11,39 ms` p95, `1,11 MB` snapshot bersih) | Snapshot konsisten tanpa mengunci pembacaan WAL |
| **Backend Memory Footprint (RSS)** | **`405,59 MB`** RSS (`247,24 MB` Heap Used) setelah beban uji | **`10,25 MB`** RSS (Peak **`13,26 MB`**, Private Commit **`4,24 MB`**) | **~39,6x lebih hemat RAM** pada proses backend |

> **Catatan Transparansi Metodologi:**
> 1. Pada `v1.1.0`, metrik HTTP (`/data`, `/api`, `/backup`) mencakup beban jaringan loopback + konkuren Express (`concurrency 3-15`), sedangkan pada `v2.0.0` (aplikasi desktop single-machine offline) komunikasi berlangsung lokal in-process melalui Tauri IPC (diukur sebagai kueri SQLite + serialisasi `serde_json`).
> 2. Angka memori `405,59 MB` (`v1.1.0`) adalah proses server Node.js saja (belum termasuk tab browser Chromium), sedangkan `10,25 MB` (`v2.0.0`) adalah proses backend Rust + SQLite saja (saat aplikasi GUI dibuka penuh, WebView2 menambahkan proses renderer sistem secara terpisah).

---

## 6. Perbandingan Visual: Before (`v1.1.0`) vs After (`v2.0.0`)

| Layar | Before — `v1.1.0` (`NiceAdmin Bootstrap 5`) | After — `v2.0.0` (`Modern Heritage v2.0`) |
| :--- | :--- | :--- |
| **Halaman Login** | [`screenshots/01-login.png`](screenshots/01-login.png) | [`screenshots-v2/01-login.png`](screenshots-v2/01-login.png) |
| **Layar Utama / Dashboard** | [`screenshots/02-sales-index.png`](screenshots/02-sales-index.png) *(langsung ke tabel penjualan, tanpa dashboard arus kas)* | [`screenshots-v2/02-dashboard-light.png`](screenshots-v2/02-dashboard-light.png) & [`screenshots-v2/03-dashboard-dark.png`](screenshots-v2/03-dashboard-dark.png) |
| **Daftar Penjualan** | [`screenshots/02-sales-index.png`](screenshots/02-sales-index.png) | [`screenshots-v2/04-sales-list.png`](screenshots-v2/04-sales-list.png) |
| **Detail Nota Penjualan** | [`screenshots/03-sales-detail.png`](screenshots/03-sales-detail.png) | [`screenshots-v2/05-sales-detail.png`](screenshots-v2/05-sales-detail.png) *(Multi-UOM, kurir, alert kredit, Void payment)* |
| **Cetak / Desain Nota** | [`screenshots/04-sales-receipt-pdf.png`](screenshots/04-sales-receipt-pdf.png) *(PDF A4 statis)* | [`screenshots-v2/08-receipt-designer.png`](screenshots-v2/08-receipt-designer.png) *(Visual Receipt Designer 48-kolom ESC/P)* |
| **Daftar Pembelian (PO)** | [`screenshots/05-purchases-index.png`](screenshots/05-purchases-index.png) | [`screenshots-v2/06-purchases-list.png`](screenshots-v2/06-purchases-list.png) |
| **Inventori & Stok** | [`screenshots/07-items-index.png`](screenshots/07-items-index.png) | [`screenshots-v2/07-inventory-items.png`](screenshots-v2/07-inventory-items.png) *(+ Riwayat Stock Opname)* |
| **Pengguna & Audit / Pengaturan** | [`screenshots/10-admins-index.png`](screenshots/10-admins-index.png) | [`screenshots-v2/10-users-rbac.png`](screenshots-v2/10-users-rbac.png), [`screenshots-v2/09-audit-trail.png`](screenshots-v2/09-audit-trail.png), [`screenshots-v2/11-settings-backup.png`](screenshots-v2/11-settings-backup.png) |

---

## 7. Ringkasan Pelajaran Arsitektur

1. **MVP Web (`v1.1.0`) tepat untuk validasi cepat**, tetapi tidak semua masalah operasional UMKM (seperti zero-setup kasir dan cetak raw ESC/P dot-matrix 2-ply) efisien diselesaikan di dalam browser.
2. **Desain skema & indeks lebih menentukan daripada sekadar ganti bahasa**, namun menggabungkan **skema SQLite WAL terindeks** dengan **Rust native (`rusqlite` + `rust_xlsxwriter` + `winspool.drv`)** menghasilkan lompatan performa 14x-570x sekaligus memangkas footprint backend hingga ~40x dan menghasilkan executable mandiri `9,67 MB`.
3. **Keterbukaan untuk pembelajaran:** Versi `v1.1.0` tetap dipertahankan sebagai repositori non-komersial terbuka (`https://github.com/naufallariff/uwais-telur-old-pos`) agar mahasiswa dan engineer dapat mempelajari langsung titik transisi dari prototipe MVC klasik ke arsitektur desktop ERP modern.
