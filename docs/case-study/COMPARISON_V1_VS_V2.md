# Head-to-Head Comparison: Uwais Telur `v1.1.0` vs. `v2.0.0`

This report objectively compares the architecture, user interface quality, and measured benchmark results on identical hardware between the initial web version **`uwais-telur-old-pos` (`v1.1.0`: Node.js + Express + EJS + SQLite)** and the re-engineered desktop version **`uwais-telur` (`v2.0.0`: Tauri v2 + Rust + React 19 + SQLite WAL)**.

All figures below are taken directly from live benchmark executions:
- Raw JSON `v1.1.0`: [`benchmarks/uwais-telur-old-benchmark.json`](benchmarks/uwais-telur-old-benchmark.json)
- Raw JSON `v2.0.0`: [`benchmarks/uwais-telur-v2-benchmark.json`](benchmarks/uwais-telur-v2-benchmark.json)

---

## 1. Environment & Test Dataset (Apples-to-Apples)

| Parameter | `v1.1.0` (`uwais-telur-old-pos`) | `v2.0.0` (`uwais-telur`) |
| :--- | :--- | :--- |
| **Test Date** | 2026-12-08 | 2026-12-08 |
| **Platform & OS** | `Windows x64` (12 logical cores) | `Windows x64` (12 logical cores) |
| **Runtime / Compiler** | `Node.js v26.14.0` (`sqlite3` + `Express 4` + `EJS`) | `rustc 1.100.1` (`--release`: `opt-level=3`, `LTO`, `strip=true`) |
| **Database Engine** | SQLite (disk-backed, default journal mode, no composite indexes) | SQLite bundled (`rusqlite 0.32`, disk-backed, **WAL mode**, **19 indexes**) |
| **Master Dataset** | `250` customers, `30` suppliers, `50` items | `250` customers, `30` suppliers, `50` items |
| **Transaction Dataset** | `1,200` sales (`1,200` order rows) + `350` purchases | `1,200` sales (`2,425` line items) + `350` purchases (`701` line items) + `1,395` payments + `300` expenses + `301` audit logs |
| **Total Rows Inserted** | ~`1,880+` relational rows | ~`5,700+` relational rows (`1.11 MB` consolidated DB size) |
| **Automated Test Suite** | Jest: `8 passed, 0 failed` (`npm run lint`: 0 errors) | Cargo test: `15 passed, 0 failed` |

---

## 2. Architecture & Capability Comparison

| Dimension | `v1.1.0` (Legacy Web — Non-Commercial) | `v2.0.0` (Desktop ERP — Production) |
| :--- | :--- | :--- |
| **Deployment Model** | Local web server (`node app.js` + manual browser launch) | Unified Windows desktop app (**`9.67 MB`** release `.exe`, offline-first, signed auto-updater) |
| **Code Architecture** | Classic MVC (`routes -> controllers -> models`) | Layered Separation of Concerns (`commands -> services -> repositories -> db`) |
| **UI & Design System** | Third-party **NiceAdmin (Bootstrap 5)** template + EJS SSR + jQuery | Custom **Modern Heritage v2.0** design system (React 19, Tailwind CSS v4, Light/Dark mode, i18n ID/EN) |
| **Security & Access** | `express-session` (`MemoryStore`), single admin role + superadmin ID guard | `bcrypt` hashing, login rate limiter (lockout after 5 failures), 3-tier RBAC (`Superadmin`, `Owner`, `Cashier`), IDOR guard, strict CSP |
| **Transaction Integrity** | Payment totals computed via correlated subquery on read | Atomic denormalized `paid_amount` column, overpayment guard, negative-stock guard, mandatory reason for payment `VOID` |
| **Business Modules** | Sales, Purchases, Inventory, Customers, Suppliers, Admins | All v1 modules + **Cash Flow & Micro Balance Sheet Dashboard**, **Multi-UOM**, **AR/AP Aging & Credit Limits**, **Couriers**, **Operating Expenses**, **Stock Opname**, **Audit Trail**, **Visual Receipt Designer** |
| **Receipt Printing** | `PDFKit` (render A4 PDF to `temp/`) -> rasterized via `pdf-to-printer` | Raw **ESC/P** byte stream directly to Windows Print Spooler (`winspool.drv`) for dot-matrix & thermal receipt printers |
| **Data Backup** | Manual 1-sheet Excel export (`GET /backup`) | **5-sheet** Excel export (`rust_xlsxwriter`) + atomic SQLite **`VACUUM INTO`** backup (manual & automated daily, 7-day retention) |

---

## 3. Startup, Seeding & Distribution Benchmarks

| Metric | `v1.1.0` (Node.js) | `v2.0.0` (Rust Release) | Delta / Speedup |
| :--- | :---: | :---: | :---: |
| **Cold Bootstrap / DB Open + Migrations** | `1,681.64 ms` | **`121.70 ms`** *(+ `221.94 ms` initial account bcrypt on first run only)* | **13.8x faster** (regular boot) |
| **Full-Scale Dataset Seed (1 SQL transaction)** | `490.89 ms` (~1,880 rows) | **`28.00 ms`** (`34.75 ms` wall; ~5,700 rows) | **14.1x - 17.5x faster** (for ~3x row volume) |
| **Executable / Runtime Footprint** | Requires Node.js runtime + `node_modules` + browser | **`9.67 MB`** (`10,144,768 bytes`) single stripped `.exe` (uses OS-native WebView2) | Zero Node.js runtime dependency |

---

## 4. SQLite Query Benchmarks (`25 iterations / query`)

| Query | `v1.1.0` Avg (ms) | `v1.1.0` p95 (ms) | `v2.0.0` Avg (ms) | `v2.0.0` p95 (ms) | Speedup (Avg) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`sales_list_page_25`** (`LIMIT 25`) | `13.62` | `14.15` | **`0.686`** | **`0.739`** | **19.9x faster** |
| **`sales_search_lunas_25`** (Filter `"Lunas"`) | `17.26` | `19.21` | **`0.781`** | **`0.880`** | **22.1x faster** |
| **`sales_detail_single`** (Header + Items + Payments) | `4.09` | `4.74` | **`0.109`** | **`0.117`** | **37.5x faster** |
| **`purchases_list_page_25`** (`LIMIT 25`) | `2.05` | `2.72` | **`0.278`** | **`0.286`** | **7.4x faster** |
| **`items_paginated_25`** (`LIMIT 25`) | `1.18` | `1.90` | **`0.158`** | **`0.171`** | **7.5x faster** |
| **`customers_paginated_25`** *(v2)* | - | - | **`0.131`** | **`0.134`** | Measured in v2 |
| **`audit_logs_page_25`** *(v2)* | - | - | **`0.074`** | **`0.076`** | Measured in v2 |
| **`sales_search_keyword_25`** (`"Berkah"`) *(v2)* | - | - | **`3.178`** | **`3.354`** | 6-column keyword search |
| **`dashboard_get_summary`** *(v2 — full aggregation)* | - | - | **`5.624`** | **`5.935`** | 26+ metrics + charts + aging < 6 ms |

### Why Is the Query Performance Gap So Large?
1. **Elimination of Correlated Subqueries:** In `v1.1.0`, every row in the sales list recalculated `SUM(payment_amount)` through an unindexed subquery. In `v2.0.0`, `paid_amount` is updated atomically inside the SQL transaction whenever a payment is recorded or voided.
2. **ISO-8601 Timestamps + 19 Indexes:** `v1.1.0` sorted `DD-MM-YYYY HH:MM:SS` strings using `datetime(substr(...))`, forcing full table scans and temporary B-tree sorts. `v2.0.0` stores `YYYY-MM-DD HH:MM:SS` with `idx_sales_invoices_issued (issued_at DESC)`.
3. **Native FFI Without Event Loop Marshaling:** `rusqlite` executes the SQLite C API synchronously on dedicated worker threads (`tokio::task::spawn_blocking`) without per-row V8 JavaScript object marshaling.

---

## 5. Heavy Operations, Payload & Memory Benchmarks

| Operation / Metric | `v1.1.0` (Node.js + Express + EJS) | `v2.0.0` (Rust + Tauri IPC) | Observed Comparison |
| :--- | :--- | :--- | :--- |
| **Load 25 Sales Rows (End-to-End)** | `GET /data?limit=25`: **`394.70 ms`** avg (`49.49 KB` SSR HTML, concurrency 15) | `list_sales` + JSON IPC: **`0.690 ms`** avg (`7.00 KB` JSON) | **~572x faster** (backend + serialize), **7.1x smaller** payload |
| **Heavy Endpoint / Main Summary** | `GET /api` (`LIMIT 1000` JSON + subquery): **`1,402.82 ms`** avg (`241.08 KB`, `7.11 req/s`) | `get_dashboard_summary` + JSON IPC: **`5.681 ms`** avg (`36.08 KB`, 26 metrics + chart + aging) | **~247x faster**, zero unbounded `getAll` |
| **Excel Export (`.xlsx`, 1,200 sales)** | `GET /backup` (`ExcelJS`, **1 sheet**): **`600.18 ms`** avg (`121.96 KB`) | `export_xlsx_5_sheets` (`rust_xlsxwriter`, **5 sheets**: Summary, 1,200 Sales, 350 POs, 300 Expenses, 50 Items): **`28.05 ms`** avg (`75.80 KB`) | **21.4x faster** while exporting **5x more sheets** |
| **Print-Ready Receipt Generation** | `GET /nota-preview/:id` (`PDFKit` A4 PDF): **`36.26 ms`** avg (`106.39 ms` p95, `19.53 KB` PDF) | Raw 48-column ESC/P byte generation: **`0.014 ms`** avg (`0.015 ms` p95, **`988 bytes`**) | **~2,590x faster**, **~20x smaller** payload, crisp native dot-matrix output |
| **Atomic SQLite Backup (`VACUUM INTO`)** | Not available | **`10.73 ms`** avg (`11.39 ms` p95, `1.11 MB` clean snapshot) | Consistent snapshot without blocking WAL reads |
| **Backend Memory Footprint (RSS)** | **`405.59 MB`** RSS (`247.24 MB` Heap Used) after load | **`10.25 MB`** RSS (Peak **`13.26 MB`**, Private Commit **`4.24 MB`**) | **~39.6x lower RAM** in the backend process |

> **Methodology Transparency Notes:**
> 1. In `v1.1.0`, HTTP metrics (`/data`, `/api`, `/backup`) include loopback networking and concurrent Express request handling (`concurrency 3-15`), whereas in `v2.0.0` (single-machine offline desktop app) communication occurs in-process via Tauri IPC (measured as SQLite query execution + `serde_json` serialization).
> 2. The `405.59 MB` (`v1.1.0`) figure covers only the Node.js server process (excluding the Chromium browser tab), while `10.25 MB` (`v2.0.0`) covers the Rust + SQLite backend process (when the full GUI window is open, the OS WebView2 renderer adds a separate system process).

---

## 6. Visual Comparison: Before (`v1.1.0`) vs. After (`v2.0.0`)

| Screen | Before — `v1.1.0` (`NiceAdmin Bootstrap 5`) | After — `v2.0.0` (`Modern Heritage v2.0`) |
| :--- | :--- | :--- |
| **Login Screen** | [`screenshots/01-login.png`](screenshots/01-login.png) | [`screenshots-v2/01-login.png`](screenshots-v2/01-login.png) |
| **Home / Dashboard** | [`screenshots/02-sales-index.png`](screenshots/02-sales-index.png) *(opens directly to sales table, no cash-flow dashboard)* | [`screenshots-v2/02-dashboard-light.png`](screenshots-v2/02-dashboard-light.png) & [`screenshots-v2/03-dashboard-dark.png`](screenshots-v2/03-dashboard-dark.png) |
| **Sales List** | [`screenshots/02-sales-index.png`](screenshots/02-sales-index.png) | [`screenshots-v2/04-sales-list.png`](screenshots-v2/04-sales-list.png) |
| **Sales Invoice Detail** | [`screenshots/03-sales-detail.png`](screenshots/03-sales-detail.png) | [`screenshots-v2/05-sales-detail.png`](screenshots-v2/05-sales-detail.png) *(Multi-UOM, courier tracking, credit alerts, Void payment)* |
| **Receipt Printing / Design** | [`screenshots/04-sales-receipt-pdf.png`](screenshots/04-sales-receipt-pdf.png) *(static A4 PDF)* | [`screenshots-v2/08-receipt-designer.png`](screenshots-v2/08-receipt-designer.png) *(48-column ESC/P Visual Receipt Designer)* |
| **Purchase Orders (PO)** | [`screenshots/05-purchases-index.png`](screenshots/05-purchases-index.png) | [`screenshots-v2/06-purchases-list.png`](screenshots-v2/06-purchases-list.png) |
| **Inventory & Stock** | [`screenshots/07-items-index.png`](screenshots/07-items-index.png) | [`screenshots-v2/07-inventory-items.png`](screenshots-v2/07-inventory-items.png) *(+ Stock Opname history)* |
| **Users, Audit & Settings** | [`screenshots/10-admins-index.png`](screenshots/10-admins-index.png) | [`screenshots-v2/10-users-rbac.png`](screenshots-v2/10-users-rbac.png), [`screenshots-v2/09-audit-trail.png`](screenshots-v2/09-audit-trail.png), [`screenshots-v2/11-settings-backup.png`](screenshots-v2/11-settings-backup.png) |

---

## 7. Key Architecture Takeaways

1. **A Web MVP (`v1.1.0`) is effective for rapid validation**, but not all operational MSME requirements (such as zero-setup cashier workflows and raw ESC/P 2-ply dot-matrix printing) are cleanly solved inside a browser.
2. **Schema design and indexing matter more than language choice alone**, yet pairing an **indexed SQLite WAL schema** with **native Rust (`rusqlite` + `rust_xlsxwriter` + `winspool.drv`)** yields 14x-570x performance gains while cutting backend memory footprint by ~40x and producing a standalone `9.67 MB` executable.
3. **Open for learning:** `v1.1.0` remains preserved as an open, non-commercial repository ([github.com/naufallariff/uwais-telur-old-pos](https://github.com/naufallariff/uwais-telur-old-pos)) so students and engineers can study the transition from a classic MVC prototype to a modern desktop ERP architecture.
