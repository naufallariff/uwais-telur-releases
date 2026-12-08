# UI Showcase — Uwais Telur v2.0.0 (`Tauri v2 + Rust + React 19`)

Dokumentasi antarmuka pengguna (*User Interface*) untuk versi desktop **Uwais Telur (`uwais-telur`)** yang dirombak total menggunakan **Tauri v2**, **Rust (`rusqlite` SQLite WAL)**, **React 19**, **TypeScript**, dan **Tailwind CSS v4** dengan sistem desain khusus **Modern Heritage v2.0**.

> **Status Pengambilan Screenshot:** Seluruh 11 screenshot UI pada resolusi desktop wide (`1920 x 1080`, terverifikasi tanpa *horizontal overflow*) telah diambil menggunakan dataset demo sintetis dari `seed_service.rs` (1.200 penjualan, 350 pembelian, 250 pelanggan, 30 pemasok, 50 barang, 300 pengeluaran, 301 log audit, serta profil toko/rekening/telepon demo) dan tersimpan di [`screenshots-v2/`](screenshots-v2/).

---

## Ringkasan Modul & Layar UI (`1920 x 1080`)

| # | Modul / Layar | Fitur UI & Teknis Utama | File Screenshot |
| :-: | :--- | :--- | :--- |
| 1 | **Login (RBAC)** | Autentikasi terenkripsi `bcrypt` + *login rate limiter* (lockout sementara setelah 5 gagal), switcher bahasa **ID/EN** (`i18n` JSON), dan toggle tema **Terang/Gelap**. | [`screenshots-v2/01-login.png`](screenshots-v2/01-login.png) |
| 2 | **Financial & Cash Flow Dashboard (Light)** | Pemantauan arus kas harian (*Tunai vs Transfer Bank*, *Pemasok vs Operasional*), filter rentang waktu (`Hari Ini / 7 / 14 / 30 Hari`), kartu KPI (*Omzet & Pertumbuhan*, *Laba Bersih & Margin*, *Ekuitas Neraca Mikro*, *Piutang & Utang*), alert piutang/utang jatuh tempo & stok menipis, grafik penjualan bulanan (*Grosir vs Eceran*), serta *donut breakdown* beban operasional. | [`screenshots-v2/02-dashboard-light.png`](screenshots-v2/02-dashboard-light.png) |
| 3 | **Financial & Cash Flow Dashboard (Dark)** | Mode Gelap (*Modern Heritage v2.0 Dark*) dengan kontras rendah-silau untuk operasional kasir pagi/malam, menjaga keterbacaan grafik dan angka `tabular-nums`. | [`screenshots-v2/03-dashboard-dark.png`](screenshots-v2/03-dashboard-dark.png) |
| 4 | **Sales & Accounts Receivable (Daftar)** | Tabel 1.200 faktur dengan paginasi SQL murni (`1-10 / 1200`), pencarian *debounced*, filter/sort per kolom, badge kurir & status pembayaran (`Lunas` / `Belum Lunas`), serta tombol cepat *Rincian* & *Cetak*. | [`screenshots-v2/04-sales-list.png`](screenshots-v2/04-sales-list.png) |
| 5 | **Sales Detail (Multi-UOM, Kredit & Void)** | Peringatan kredit & jatuh tempo pelanggan otomatis, editor baris pesanan dengan konversi **Multi-UOM** (`butir` / `kg` / `tray`), pelacakan kurir digital, serta riwayat pembayaran dengan status **Dibatalkan (VOID)** beserta alasan wajib. | [`screenshots-v2/05-sales-detail.png`](screenshots-v2/05-sales-detail.png) |
| 6 | **Purchases & Accounts Payable** | Daftar 350 *Purchase Order* ke pemasok peternakan dengan paginasi SQL (`1-10 / 350`), status pelunasan utang toko, dan pembaruan stok serta harga modal atomik. | [`screenshots-v2/06-purchases-list.png`](screenshots-v2/06-purchases-list.png) |
| 7 | **Inventory & Stock Opname** | Manajemen 50 SKU telur & kemasan (`egg tray`), kolom stok & harga beli/jual, tombol **Opname** cepat per item (dengan *negative-stock guard*), serta tabel **Riwayat Stok Opname & Telur Pecah** di panel bawah. | [`screenshots-v2/07-inventory-items.png`](screenshots-v2/07-inventory-items.png) |
| 8 | **Visual Receipt Designer** | Kanvas bebas penyusun blok nota (`Teks`, `Kiri-Kanan`, `Rumus SUM/COUNT`, `Garis`, `Spasi`, `Tabel Item`, `TTD`), palet variabel dinamis, properti blok, serta pratinjau langsung monospasi 48 kolom untuk printer dot-matrix **EPSON LX-310** (`Wartel4`), `Half-Letter`, `Thermal 80mm`, dan `Thermal 58mm`. | [`screenshots-v2/08-receipt-designer.png`](screenshots-v2/08-receipt-designer.png) |
| 9 | **Audit Trail (Riwayat Perubahan)** | Log aktivitas terpaginasi (`1-15 / 301`) dalam bahasa mudah dipahami (*Menambah*, *Mengubah*, *Mencatat Bayar*, *VOID*), filter per modul, pencarian pelaku/aktivitas, dan inspeksi *Rincian* perubahan. | [`screenshots-v2/09-audit-trail.png`](screenshots-v2/09-audit-trail.png) |
| 10 | **Users & RBAC Management** | Pengelolaan akun `Superadmin`, `Pemilik` (`owner`), dan `Kasir` (`admin`) beserta status `Aktif` / `Nonaktif` dan penegakan hak akses di backend Rust. | [`screenshots-v2/10-users-rbac.png`](screenshots-v2/10-users-rbac.png) |
| 11 | **Settings, Printer & Backup** | Konfigurasi profil toko untuk header nota, pemilihan printer USB/Windows & profil kertas ESC/P, ekspor laporan Excel 5-sheet (`.xlsx`), backup manual SQLite (`VACUUM INTO`), riwayat auto-backup harian (retensi 7 hari), dan informasi versi aplikasi (`v2.0.0`) untuk *Auto-Updater*. | [`screenshots-v2/11-settings-backup.png`](screenshots-v2/11-settings-backup.png) |

---

## Pratinjau Visual Utama

### 1. Financial & Cash Flow Dashboard (Light & Dark Mode)

![Dashboard Light Mode v2.0](screenshots-v2/02-dashboard-light.png)

![Dashboard Dark Mode v2.0](screenshots-v2/03-dashboard-dark.png)

### 2. Sales Detail — Multi-UOM, Peringatan Jatuh Tempo, Kurir & Pembayaran VOID

![Sales Detail Multi-UOM dan Void v2.0](screenshots-v2/05-sales-detail.png)

### 3. Visual Receipt Designer — Kanvas ESC/P 48 Kolom (EPSON LX-310)

![Visual Receipt Designer v2.0](screenshots-v2/08-receipt-designer.png)

### 4. Inventory & Stock Opname, Audit Trail, dan Pengaturan Backup

![Inventory dan Stock Opname v2.0](screenshots-v2/07-inventory-items.png)

![Audit Trail v2.0](screenshots-v2/09-audit-trail.png)

![Settings Printer dan Backup v2.0](screenshots-v2/11-settings-backup.png)

---

## Ringkasan Evolusi Desain (`NiceAdmin v1.x` ke `Modern Heritage v2.0`)

| Aspek Desain | `v1.x` (`uwais-telur-old`) | `v2.0.0` (`uwais-telur`) |
| :--- | :--- | :--- |
| **Sistem Desain** | Template pihak ketiga **NiceAdmin (Bootstrap 5)** (non-komersial) | Sistem desain orisinal **Modern Heritage v2.0** (Tailwind CSS v4, token warna semantik) |
| **Identitas Visual** | Biru standar admin dashboard | Hijau hutan (`#365648`), kanvas krem hangat (`#F7F4EB`), aksen emas (`#CBA35C`) |
| **Tipografi & Angka** | Font standar template web | *Fraunces* (judul editorial) + *Inter* + `tabular-nums` agar kolom Rupiah sejajar vertikal |
| **Tema & Bahasa** | Hanya mode Terang, teks hardcode Indonesia | Mode **Terang & Gelap**, `i18n` penuh **Indonesia / Inggris** (`id.json` / `en.json`) |
| **Efisiensi Kasir** | Klik mouse + reload partial AJAX EJS | Navigasi *keyboard-first* (`Alt+1..4`, `Alt+D`, `Alt+K`, `Enter-Flow`), sidebar collapsible |
| **Cetak & Layout Nota** | Template PDFKit tetap di kode backend | **Visual Receipt Designer** bebas blok + raw **ESC/P** langsung ke Windows Print Spooler |
