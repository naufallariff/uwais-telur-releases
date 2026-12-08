# Uwais Telur — Pusat Unduhan POS

Distribusi installer Windows dan halaman unduhan resmi **Uwais Telur POS & UMKM ERP**.

- [Unduh aplikasi POS](https://naufallariff.github.io/uwais-telur-releases/)
- [Website Uwais Telur](https://uwais-telur-website.pages.dev/)
- [Semua rilis dan catatan pembaruan](https://github.com/naufallariff/uwais-telur-releases/releases)

## Instalasi dan pembaruan

1. Buka halaman unduhan dan ambil installer `.exe` untuk Windows 10 / 11 x64.
2. Jalankan installer dan ikuti setup.
3. Buka Uwais Telur dari menu Start. Database lokal disiapkan pada penggunaan pertama.

Cadangkan database sebelum memperbarui. Jika tersedia pada versi terpasang, periksa pembaruan melalui **Pengaturan → Pembaruan Aplikasi**. Internet diperlukan untuk mengunduh installer dan pembaruan.

## Halaman unduhan

Halaman menyediakan panduan singkat, pencarian riwayat versi, tema terang/gelap, dan kontak pembuat. Data mengikuti GitHub Releases publik: draft dan prerelease tidak ditampilkan. Jika API gagal atau mencapai rate limit, gunakan tautan langsung ke Releases. Catatan pembaruan ditampilkan sebagai teks; format lengkap tersedia di detail rilis GitHub.

| Lokasi | Isi |
| --- | --- |
| `site/` | HTML, CSS, dan JavaScript halaman |
| `site/assets/` | Logo dan font yang dipublikasikan beserta lisensi font |
| `assets/` | Aset sumber lokal; diabaikan Git |
| `tests/` | Pemeriksaan halaman dan pemilihan rilis |
| `.github/workflows/pages.yml` | Pengujian dan deployment GitHub Pages |

GitHub Actions menerbitkan hanya folder `site/` setelah perubahan terkait di-push ke `main`. Installer tetap berada di GitHub Releases. Publikasikan versi dan catatan pembaruan melalui Releases agar halaman mengikuti secara otomatis.

Pemeriksaan lokal, tanpa instalasi dependency:

```sh
node --test tests/*.test.mjs
node --check site/app.mjs
```

Untuk rollback halaman, revert commit terkait dan push ke `main`. Installer serta metadata updater tetap dikelola melalui Releases. Jangan unggah memori internal, database, kredensial, atau ringkasan pengembangan privat ke repo publik ini.

## Architecture Case Study, Benchmarks & UI Evolution (`v1.1.0` vs. `v2.0.0`)

Technical documentation covering the architectural evolution from the initial web prototype (`v1.1.0`: Node.js + Express + EJS + SQLite) to the offline-first desktop application (`v2.0.0`: Tauri v2 + Rust + React 19 + SQLite WAL):

- [Head-to-Head Comparison (`v1.1.0` vs. `v2.0.0`)](docs/case-study/COMPARISON_V1_VS_V2.md) — Architecture, capabilities, startup/query/memory benchmarks, and Before vs. After visual comparison.
- [Performance Report (`v1.1.0`)](docs/case-study/PERFORMANCE_REPORT.md) — Measured SQLite, EJS SSR, HTTP API, Excel export, and PDF receipt benchmarks on the legacy web version.
- [UI Showcase (`v2.0.0`)](docs/case-study/UI_SHOWCASE_V2.md) — 11 inline `1920 x 1080` screenshots (*Modern Heritage v2.0* Light & Dark modes) with module breakdowns.
- [UI Showcase (`v1.1.0`)](docs/case-study/UI_SHOWCASE.md) — 10 inline `1920 x 1080` screenshots (*NiceAdmin Bootstrap 5*) of the legacy web version.

## Pembuat

Dibuat oleh [naufallariff](https://github.com/naufallariff). Kontak: [naufalarif09@gmail.com](mailto:naufalarif09@gmail.com).

## Lisensi

[Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/). Lihat [LICENCE](LICENCE); lisensi font disertakan di `site/assets/fonts/`.
