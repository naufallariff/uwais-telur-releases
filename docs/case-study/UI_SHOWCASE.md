# UI Showcase — Uwais Telur v1.x (`Express.js + EJS + NiceAdmin`)

Dokumentasi antarmuka pengguna (*User Interface*) untuk versi web awal **Uwais Telur (`uwais-telur-old`)** yang dibangun menggunakan template **NiceAdmin (Bootstrap 5)**, **EJS Server-Side Rendering**, **Select2**, dan **jQuery AJAX**.

> **Status Pengambilan Screenshot:** Seluruh 10 screenshot UI pada viewport wide (`1920x1080`) telah diambil ulang menggunakan database demo sintetis (`http://localhost:3100`, nomor telepon dummy `0812111111xx`, kredit `fyuraa`, serta perbaikan sidebar & overflow kanan) dan tersimpan di [`screenshots/`](screenshots/).

---

## Ringkasan Alur & Modul UI

| # | Modul / Rute | File View EJS | Fitur UI Utama | Target Screenshot |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Login Admin** (`/login`) | `frontend/views/auth/login.ejs` | Form autentikasi berbasis sesi (`express-session`), validasi Bootstrap (`needs-validation`), alert error flash message. | `screenshots/01-login.png` |
| 2 | **Data Penjualan** (`/`) | `frontend/views/sales/index.ejs` & `_table.ejs` | Pencarian real-time AJAX, dropdown limit (`5`/`10`/`20`/`50`), tombol Export Excel, modal pilih pelanggan (Select2) + quick-add pelanggan, badge status (`Lunas` / `Belum Lunas`), pagination. | `screenshots/02-sales-index.png` |
| 3 | **Detail Penjualan** (`/details/:id`) | `frontend/views/sales/details.ejs` | Info pelanggan, tabel order dinamis (tambah/ubah/hapus baris item + auto-kalkulasi subtotal), modal riwayat & input pembayaran cicilan, tombol Preview & Cetak Nota. | `screenshots/03-sales-detail.png` |
| 4 | **Preview Nota PDF** (`/nota-preview/:id`) | Generated via `PDFKit` | Pratinjau faktur A4 portrait lengkap dengan logo Toko Uwais Telur, detail pelanggan, rincian item, total tagihan, rekening transfer, dan kolom tanda tangan. | `screenshots/04-sales-receipt-pdf.png` |
| 5 | **Data Pembelian** (`/purchases`) | `frontend/views/purchases/index.ejs` & `_table.ejs` | Daftar PO ke supplier dengan pencarian & paginasi AJAX, export Excel pembelian, modal pilih/tambah supplier. | `screenshots/05-purchases-index.png` |
| 6 | **Detail Pembelian** (`/purchases/details/:id`) | `frontend/views/purchases/details.ejs` | Informasi supplier, tabel item pembelian (otomatis menambah stok barang), pencatatan pembayaran ke supplier, dan preview faktur pembelian. | `screenshots/06-purchases-detail.png` |
| 7 | **Data Stok Barang** (`/items`) | `frontend/views/items/index.ejs`, `_table.ejs`, `details.ejs` | Tabel inventori telur (kode, jenis, supplier, stok, harga beli, harga jual, satuan), modal tambah barang, halaman detail edit & hapus stok. | `screenshots/07-items-index.png` |
| 8 | **Data Pelanggan** (`/customers`) | `frontend/views/customers/index.ejs`, `_table.ejs`, `details.ejs` | Direktori pelanggan grosir/ritel, pencarian & pagination AJAX, modal tambah pelanggan dengan validasi pola nomor HP. | `screenshots/08-customers-index.png` |
| 9 | **Data Supplier** (`/suppliers`) | `frontend/views/suppliers/index.ejs`, `_table.ejs`, `details.ejs` | Direktori pemasok/peternakan telur dengan CRUD lengkap dan pencarian terpaginasi. | `screenshots/09-suppliers-index.png` |
| 10 | **Data Admin** (`/admins`) | `frontend/views/admins/index.ejs`, `_table.ejs`, `details.ejs` | Manajemen akun kasir/admin dengan proteksi Superadmin (`A00000001`) dan modal konfirmasi password admin aktif untuk setiap perubahan sensitif. | `screenshots/10-admins-index.png` |

---

## Catatan Desain Antarmuka (v1.x vs v2.x)

- **v1.x (`uwais-telur-old`):** Mengandalkan template admin generik (**NiceAdmin Bootstrap 5**) dengan layout sidebar standar, tabel responsif berbasis partial EJS, dan interaksi modal jQuery/Select2. Cocok untuk validasi cepat kebutuhan bisnis pada tahap *Rapid Application Development (RAD)*.
- **v2.x (`uwais-telur`):** Didesain ulang dari nol dengan *Design System* khusus **Modern Heritage v2.0** (palet hijau hutan `#365648` + krem hangat `#F7F4EB` + aksen emas `#CBA35C`, tipografi *Fraunces + Inter* dengan `tabular-nums` untuk angka Rupiah, mode Gelap/Terang, dan navigasi *keyboard-first* `Enter-Flow` untuk kasir).
