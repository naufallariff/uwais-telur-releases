# Uwais Telur POS — Case Study & Architecture Evolution

This directory contains technical case study documentation detailing the engineering evolution of the **Uwais Telur** system: from an academic web prototype (**v1.1.0: Node.js + Express + EJS + SQLite**) to a production-grade offline-first desktop application (**v2.0.0: Tauri v2 + Rust + React 19 + TypeScript**).

## Document Index

| Document | Description |
| :--- | :--- |
| [COMPARISON_V1_VS_V2.md](COMPARISON_V1_VS_V2.md) | Head-to-head comparison of architecture, capabilities, Before vs. After UI, and measured benchmark results for `v1.1.0` (Node.js) vs. `v2.0.0` (Rust/Tauri). |
| [UI_SHOWCASE.md](UI_SHOWCASE.md) | User interface documentation and 10 full-resolution `1920 x 1080` inline screenshots for the legacy `v1.1.0` web application (`uwais-telur-old-pos`). |
| [UI_SHOWCASE_V2.md](UI_SHOWCASE_V2.md) | User interface documentation and 11 full-resolution `1920 x 1080` inline screenshots (*Modern Heritage v2.0* Light and Dark modes) for the `v2.0.0` desktop application. |
| [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md) | Detailed performance benchmark report covering SQLite queries, EJS SSR, HTTP API endpoints, Excel export, PDF receipt generation, and memory footprint for `v1.1.0`. |
| [benchmarks/uwais-telur-old-benchmark.json](benchmarks/uwais-telur-old-benchmark.json) | Raw JSON output from the measured `v1.1.0` benchmark suite (`scripts/benchmark.js` in `uwais-telur-old-pos`). |
| [benchmarks/uwais-telur-v2-benchmark.json](benchmarks/uwais-telur-v2-benchmark.json) | Raw JSON output from the measured `v2.0.0` Rust `--release` benchmark suite (`examples/benchmark_v2.rs`) along with release binary metrics. |

## Visual Assets (`1920 x 1080` Widescreen — Synthetic Demo Dataset)

- [`screenshots/`](screenshots/) — 10 UI screenshots of `v1.1.0` (*NiceAdmin Bootstrap 5*).
- [`screenshots-v2/`](screenshots-v2/) — 11 UI screenshots of `v2.0.0` (*Modern Heritage v2.0* Light & Dark modes).

## Project Context

- **v1.1.0 Legacy (`uwais-telur-old-pos`):** A non-commercial academic web prototype built with Express.js + EJS + SQLite3 for an undergraduate thesis (2025) and published in *The Indonesian Journal of Computer Science (IJCS)* ([DOI: 10.33022/ijcs.v14i5.4961](https://doi.org/10.33022/ijcs.v14i5.4961)). Public repository: [github.com/naufallariff/uwais-telur-old-pos](https://github.com/naufallariff/uwais-telur-old-pos).
- **v2.0.0 Desktop ERP (`uwais-telur`):** An offline-first Windows desktop application (`9.67 MB` single stripped release executable) built with Tauri v2 + Rust + React 19, featuring raw ESC/P dot-matrix & thermal printing (`winspool.drv`), SQLite WAL mode with 19 indexes, Multi-UOM, AR/AP aging, RBAC, audit trail, atomic `VACUUM INTO` backups, and a *Visual Receipt Designer*.
