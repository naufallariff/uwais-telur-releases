# Performance Testing Report — `uwais-telur-old-pos` (`v1.1.0`)

This report documents measured performance benchmark results for the initial web version of **Uwais Telur (`Node.js + Express + EJS + SQLite`)** using the `scripts/benchmark.js` suite in the public [uwais-telur-old-pos](https://github.com/naufallariff/uwais-telur-old-pos) repository against an isolated SQLite database.

---

## 1. Environment & Test Dataset

- **Test Date:** 2026-12-08
- **Runtime:** `Node.js v26.14.0` (`win32 x64`)
- **Platform:** `Windows x64` (12 logical cores)
- **Synthetic Dataset Scale:**
  - `250` Customers (`customers`)
  - `30` Suppliers (`suppliers`)
  - `50` Items (`items`)
  - `1,200` Sales Transactions (`sales_transactions` + `1,200` `sales_orders` rows + payments)
  - `350` Purchase Transactions (`purchase_transactions` + `350` `purchase_orders` rows)

---

## 2. Startup & Seeding Results

| Metric | Measured Result | Notes |
| :--- | :---: | :--- |
| **Seed 1,880+ relational rows** (1 SQL transaction) | **490.89 ms** | Inserts master data + 1,200 sales + 350 purchases |
| **App & DB Cold Bootstrap** (`require('./app')` + SQLite open) | **1,681.64 ms** | Includes loading Express, Helmet, EJS, ExcelJS, and PDFKit |

---

## 3. SQLite Query Benchmark Results (`25 iterations / query`)

| Model Query | Min (ms) | Avg (ms) | p50 (ms) | p95 (ms) | Max (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `sales_list_page_25` (`LIMIT 25 OFFSET 0`) | 12.96 | **13.62** | 13.60 | 14.15 | 16.36 |
| `sales_count_all` (`COUNT(*)` + 8 `LIKE` conditions) | 1.29 | **1.66** | 1.61 | 2.05 | 2.21 |
| `sales_search_lunas_25` (Keyword filter `"lunas"`) | 14.67 | **17.26** | 17.03 | 19.21 | 19.74 |
| `sales_detail_single` (Header + Orders + Payments + Sum) | 3.14 | **4.09** | 4.15 | 4.74 | 5.29 |
| `purchases_list_page_25` (`LIMIT 25 OFFSET 0`) | 1.45 | **2.05** | 1.96 | 2.72 | 3.06 |
| `items_paginated_25` (`LIMIT 25 OFFSET 0`) | 0.77 | **1.18** | 1.14 | 1.90 | 1.96 |

> **Query Observation:** `sales_list_page_25` (~13.62 ms) is **6.6x slower** than `purchases_list_page_25` (2.05 ms) because `sales_transactions` joins 1,200 rows with 1,200 payment rows recalculated per row via a correlated subquery `COALESCE((SELECT SUM(sp.payment_amount) ...))` without an index on `sales_payments(sales_transaction_id)`, and sorts using string parsing `ORDER BY datetime(substr(...)) DESC`, forcing SQLite to perform a full table scan and temporary B-tree sort.

---

## 4. HTTP Endpoint Benchmark Results (Express + EJS SSR)

| Endpoint | Req / Concurrency | RPS (req/s) | Avg (ms) | p50 (ms) | p95 (ms) | Avg Payload | Errors |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `GET /login` (static EJS) | 100 / 10 | **261.29** | 37.49 | 35.74 | 49.48 | 5.16 KB | 0 |
| `GET /` (Sales Index SSR) | 100 / 10 | **55.10** | 177.39 | 170.46 | 239.58 | 33.54 KB | 0 |
| `GET /data?limit=25&page=1` (AJAX Table Partial) | 150 / 15 | **37.90** | 394.70 | 386.87 | 449.14 | 49.49 KB | 0 |
| `GET /api` (`LIMIT 1000` JSON + Subquery) | 60 / 10 | **7.11** | **1,402.82** | 1,395.65 | 1,442.43 | 241.08 KB | 0 |
| `GET /details/SELL0001020525` (Detail + Items) | 100 / 10 | **155.00** | 63.06 | 60.07 | 91.28 | 41.25 KB | 0 |
| `GET /backup` (Export `.xlsx` 1,200 transactions) | 15 / 3 | **5.00** | **600.18** | 576.64 | 716.78 | 121.96 KB | 0 |
| `GET /nota-preview/:id` (PDFKit A4 Receipt) | 20 / 5 | **135.16** | 36.26 | 14.32 | 106.39 | 19.53 KB | 0 |

### Memory Footprint (Post-Load)
- **RSS (Resident Set Size):** `405.59 MB`
- **Heap Used:** `247.24 MB`
- **Heap Total:** `308.57 MB`

---

## 5. Bottleneck Analysis & Solutions in `v2.0.0` (Tauri + Rust + React)

The `v1.1.0` benchmark numbers above explain the architectural motivation behind the **`v2.0.0`** rewrite:

1. **`GET /api` Bottleneck (`1,402.82 ms` / `7.11 req/s`):**
   - In `v1.1.0`, `/api` fetched up to `1,000` rows with repeated correlated subqueries and unindexed `LIKE '%...%'` filters across 8 columns.
   - **Solution in `v2.0.0`:** Eliminated unbounded `list_all_*` endpoints, introduced atomic denormalized `paid_amount` tracking, adopted indexed ISO `YYYY-MM-DD HH:MM:SS` timestamps (**19 indexes**), and enforced SQL-level pagination via `rusqlite`.
2. **SSR HTML & Event Loop Contention (`394.70 ms` on `/data?limit=25`):**
   - In `v1.1.0`, the Node.js server re-rendered EJS HTML templates per AJAX request while executing SQL queries on the same event loop thread.
   - **Solution in `v2.0.0`:** Client-side rendering in **React 19**, with Rust returning lightweight JSON DTOs over Tauri IPC and offloading heavy DB/Excel work to `tokio::task::spawn_blocking` so the UI never freezes.
3. **Memory Consumption & Browser Dependency:**
   - The `v1.1.0` Node.js server alone consumed **405.59 MB RSS** under load (excluding the Chromium browser tab), and `express-session` defaulted to in-memory `MemoryStore`.
   - **Solution in `v2.0.0`:** Native Rust + WebView2 desktop binary with no separate web daemon and no `MemoryStore`.
4. **Receipt Printing (`PDFKit` vs. Raw `ESC/P`):**
   - Although `/nota-preview` was fast once cached in `temp/` (`p50 = 14.32 ms`), initial PDF generation (`p95 = 106.39 ms`) followed by rasterized printing via `pdf-to-printer` remained slow and blurry on continuous-form dot-matrix printers.
   - **Solution in `v2.0.0`:** Direct raw **ESC/P** byte streaming to the Windows Print Spooler (`winspool.drv`).

*(Note: For direct head-to-head `v1.1.0` vs. `v2.0.0` measured Rust release benchmarks, see [COMPARISON_V1_VS_V2.md](COMPARISON_V1_VS_V2.md) and [`benchmarks/uwais-telur-v2-benchmark.json`](benchmarks/uwais-telur-v2-benchmark.json).)*

---

## Reproducing This Benchmark

```bash
git clone https://github.com/naufallariff/uwais-telur-old-pos.git
cd uwais-telur-old-pos
npm run bench
```

The raw JSON output from this benchmark session is stored in [`benchmarks/uwais-telur-old-benchmark.json`](benchmarks/uwais-telur-old-benchmark.json).
