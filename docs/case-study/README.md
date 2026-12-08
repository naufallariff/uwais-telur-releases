# Uwais Telur POS — Case Study & Architecture Evolution

Direktori ini berisi dokumentasi studi kasus teknis untuk publikasi GitHub dan LinkedIn mengenai perjalanan sistem **Toko Uwais Telur**: mulai dari prototipe web Tugas Akhir (**v1.1.0: Node.js + Express + EJS + SQLite**) hingga dirombak menjadi aplikasi desktop offline-first (**v2.0.0: Tauri v2 + Rust + React 19 + TypeScript**).

## Daftar Dokumen

| Dokumen | Deskripsi |
| :--- | :--- |
| [COMPARISON_V1_VS_V2.md](COMPARISON_V1_VS_V2.md) | Laporan perbandingan head-to-head arsitektur, fitur, UI *Before vs After*, dan angka benchmark nyata `v1.1.0` (Node.js) vs `v2.0.0` (Rust/Tauri). |
| [UI_SHOWCASE.md](UI_SHOWCASE.md) | Dokumentasi tampilan antarmuka & 10 screenshot `1920 x 1080` untuk aplikasi web legacy `v1.1.0` (`uwais-telur-old`). |
| [UI_SHOWCASE_V2.md](UI_SHOWCASE_V2.md) | Dokumentasi tampilan antarmuka & 11 screenshot `1920 x 1080` (*Modern Heritage v2.0* Light & Dark mode) untuk aplikasi desktop `v2.0.0` (`uwais-telur`). |
| [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md) | Laporan detail hasil benchmark performa SQLite, SSR EJS, API, Excel export, PDF nota, dan jejak memori `v1.1.0`. |
| [benchmarks/uwais-telur-old-benchmark.json](benchmarks/uwais-telur-old-benchmark.json) | Raw JSON output hasil benchmark terukur `v1.1.0` (`scripts/benchmark.js` pada `uwais-telur-old-pos`). |
| [benchmarks/uwais-telur-v2-benchmark.json](benchmarks/uwais-telur-v2-benchmark.json) | Raw JSON output hasil benchmark terukur `v2.0.0` Rust `--release` (`examples/benchmark_v2.rs`) beserta ukuran release binary. |

## Aset Visual (`1920 x 1080` Wide — Data Demo Sintetis)

- [`screenshots/`](screenshots/) — 10 screenshot UI `v1.1.0` (*NiceAdmin Bootstrap 5*).
- [`screenshots-v2/`](screenshots-v2/) — 11 screenshot UI `v2.0.0` (*Modern Heritage v2.0* Light & Dark mode).

## Konteks Proyek

- **v1.1.0 Legacy (`uwais-telur-old/`):** Aplikasi web prototipe akademik (non-komersial) berbasis Express.js + EJS + SQLite3 yang dikembangkan sebagai Tugas Akhir (2025) dan dipublikasikan di *The Indonesian Journal of Computer Science (IJCS)* ([DOI: 10.33022/ijcs.v14i5.4961](https://doi.org/10.33022/ijcs.v14i5.4961)). Repositori publik: `https://github.com/naufallariff/uwais-telur-old-pos`.
- **v2.0.0 Desktop ERP (`uwais-telur/`):** Aplikasi desktop Windows offline-first (`9,67 MB` release executable) berbasis Tauri v2 + Rust + React 19 dengan raw ESC/P dot-matrix printing (`winspool.drv`), SQLite WAL mode + 19 indeks, Multi-UOM, AR/AP aging, RBAC, audit trail, backup atomik `VACUUM INTO`, dan *Visual Receipt Designer*.
