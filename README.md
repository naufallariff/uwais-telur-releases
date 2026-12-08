# Uwais Telur — Official Releases

Official Windows installer and signed auto-update distribution repository for **Uwais Telur POS & UMKM ERP**.

## First-Time Installation (Windows 10 / 11)
1. Open the **[Releases](https://github.com/naufallariff/uwais-telur-releases/releases)** page.
2. Download the latest `.exe` installer from the newest release.
3. Run the installer and follow the setup wizard.
4. On first launch, the local SQLite database is initialized automatically.

## Automatic Updates
Subsequent updates are delivered automatically inside the desktop application (**Settings → Application Updates**) with digital signature verification.

## License
Distributed under the [Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/).

## Pusat unduhan

Landing page: https://naufallariff.github.io/uwais-telur-releases/

Source halaman ada di `site/`. GitHub Actions menerbitkan folder itu ke GitHub Pages setelah push ke main. Installer tetap di GitHub Releases, bukan di Git. Halaman membaca API rilis publik (30 per halaman), mengecualikan draft/prerelease, dan menyediakan tautan langsung GitHub bila API gagal atau mencapai rate limit. Catatan rilis ditampilkan sebagai teks aman; format Markdown lengkap dapat dibaca di detail GitHub.

Publikasikan versi dan catatan pembaruan melalui GitHub Releases agar halaman otomatis mengikuti. Jangan unggah memori internal, database, kredensial, atau ringkasan pengembangan privat ke repo publik ini.

Pemeriksaan lokal: `node --test tests/releases.test.mjs` dan `node --check site/app.mjs`. Tidak membutuhkan instalasi dependency. Rollback halaman: revert commit halaman dan push main; installer/updater tetap dikelola lewat Releases.
