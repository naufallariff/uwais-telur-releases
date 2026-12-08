# UI Showcase — Uwais Telur `v2.0.0` (`Tauri v2 + Rust + React 19`)

User interface documentation for the desktop edition of **Uwais Telur (`uwais-telur`)**, completely re-engineered with **Tauri v2**, **Rust (`rusqlite` SQLite WAL)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** using the custom **Modern Heritage v2.0** design system.

> **Screenshot Capture Notes:** All 11 UI screenshots were captured at widescreen desktop resolution (`1920 x 1080`, verified with zero horizontal overflow) using a synthetic demo dataset (1,200 sales, 350 purchases, 250 customers, 30 suppliers, 50 items, 300 expenses, 301 audit logs, and synthetic store/payment/phone profiles) and are stored in [`screenshots-v2/`](screenshots-v2/).

---

## Module & Screen Summary (`1920 x 1080`)

| # | Module / Screen | Key UI & Technical Features | Screenshot |
| :-: | :--- | :--- | :--- |
| 1 | **Login (RBAC)** | `bcrypt`-hashed authentication + login rate limiter (temporary lockout after 5 failed attempts), **ID/EN** language switcher (`i18n` JSON), and **Light/Dark** theme toggle. | [`screenshots-v2/01-login.png`](screenshots-v2/01-login.png) |
| 2 | **Financial & Cash Flow Dashboard (Light)** | Daily cash-flow monitoring (*Cash vs. Bank Transfer*, *Suppliers vs. Operating Expenses*), date-range filter (`Today / 7 / 14 / 30 Days`), KPI cards (*Revenue & Growth*, *Net Profit & Margin*, *Micro Balance Sheet Equity*, *Receivables & Payables*), overdue AR/AP & low-stock alerts, monthly sales chart (*Wholesale vs. Retail*), and operating expense donut breakdown. | [`screenshots-v2/02-dashboard-light.png`](screenshots-v2/02-dashboard-light.png) |
| 3 | **Financial & Cash Flow Dashboard (Dark)** | Low-glare dark mode (*Modern Heritage v2.0 Dark*) tailored for early-morning and late-night cashier operations while preserving chart legibility and `tabular-nums` alignment. | [`screenshots-v2/03-dashboard-dark.png`](screenshots-v2/03-dashboard-dark.png) |
| 4 | **Sales & Accounts Receivable (List)** | Table of 1,200 invoices with pure SQL pagination (`1-10 / 1200`), debounced search, per-column filtering/sorting, courier & payment status badges (`Lunas` / `Belum Lunas`), and quick *Details* & *Print* actions. | [`screenshots-v2/04-sales-list.png`](screenshots-v2/04-sales-list.png) |
| 5 | **Sales Detail (Multi-UOM, Credit & Void)** | Automatic customer credit limit & overdue alerts, order line editor with **Multi-UOM** conversion (`butir` / `kg` / `tray`), digital courier tracking, and payment history supporting **VOID** status with mandatory reason. | [`screenshots-v2/05-sales-detail.png`](screenshots-v2/05-sales-detail.png) |
| 6 | **Purchases & Accounts Payable** | List of 350 farm supplier *Purchase Orders* with SQL pagination (`1-10 / 350`), payable settlement status, and atomic stock & cost-price updates. | [`screenshots-v2/06-purchases-list.png`](screenshots-v2/06-purchases-list.png) |
| 7 | **Inventory & Stock Opname** | Management of 50 egg & packaging SKUs, stock & buy/sell price columns, quick per-item **Opname** action (with negative-stock guard), and a **Stock Opname & Broken Eggs History** panel below. | [`screenshots-v2/07-inventory-items.png`](screenshots-v2/07-inventory-items.png) |
| 8 | **Visual Receipt Designer** | Free-form block canvas (`Text`, `Left-Right`, `SUM/COUNT Formula`, `Divider`, `Spacer`, `Item Table`, `Signature`), dynamic variable palette, block inspector, and live 48-column monospace preview for dot-matrix and thermal ESC/P printers. | [`screenshots-v2/08-receipt-designer.png`](screenshots-v2/08-receipt-designer.png) |
| 9 | **Audit Trail (Activity Log)** | Paginated activity log (`1-15 / 301`) with human-readable actions (*Created*, *Updated*, *Recorded Payment*, *VOID*), module filters, actor/activity search, and change detail inspection. | [`screenshots-v2/09-audit-trail.png`](screenshots-v2/09-audit-trail.png) |
| 10 | **Users & RBAC Management** | Account management for `Superadmin`, `Owner` (`owner`), and `Cashier` (`admin`) with `Active` / `Inactive` status and Rust backend role enforcement. | [`screenshots-v2/10-users-rbac.png`](screenshots-v2/10-users-rbac.png) |
| 11 | **Settings, Printer & Backup** | Store header profile configuration, USB/Windows printer & ESC/P profile selection, 5-sheet Excel export (`.xlsx`), manual SQLite backup (`VACUUM INTO`), daily auto-backup history (7-day retention), and application version info (`v2.0.0`) for the *Auto-Updater*. | [`screenshots-v2/11-settings-backup.png`](screenshots-v2/11-settings-backup.png) |

---

## Inline Visual Gallery (`1920 x 1080`)

### 1. Login (RBAC, Language Switcher & Theme Toggle)
![v2.0.0 Login Screen](screenshots-v2/01-login.png)

### 2. Financial & Cash Flow Dashboard (Light Mode)
![v2.0.0 Dashboard Light Mode](screenshots-v2/02-dashboard-light.png)

### 3. Financial & Cash Flow Dashboard (Dark Mode)
![v2.0.0 Dashboard Dark Mode](screenshots-v2/03-dashboard-dark.png)

### 4. Sales & Accounts Receivable List
![v2.0.0 Sales List](screenshots-v2/04-sales-list.png)

### 5. Sales Detail — Multi-UOM, Overdue Alerts, Courier & Payment VOID
![v2.0.0 Sales Detail](screenshots-v2/05-sales-detail.png)

### 6. Purchases & Accounts Payable List
![v2.0.0 Purchases List](screenshots-v2/06-purchases-list.png)

### 7. Inventory & Stock Opname History
![v2.0.0 Inventory and Stock Opname](screenshots-v2/07-inventory-items.png)

### 8. Visual Receipt Designer — 48-Column ESC/P Canvas
![v2.0.0 Visual Receipt Designer](screenshots-v2/08-receipt-designer.png)

### 9. Audit Trail
![v2.0.0 Audit Trail](screenshots-v2/09-audit-trail.png)

### 10. Users & RBAC Management
![v2.0.0 Users and RBAC Management](screenshots-v2/10-users-rbac.png)

### 11. Settings, Printer & Atomic Backup
![v2.0.0 Settings Printer and Backup](screenshots-v2/11-settings-backup.png)

---

## Design Evolution Summary (`NiceAdmin v1.x` to `Modern Heritage v2.0`)

| Design Aspect | `v1.1.0` (`uwais-telur-old-pos`) | `v2.0.0` (`uwais-telur`) |
| :--- | :--- | :--- |
| **Design System** | Third-party **NiceAdmin (Bootstrap 5)** template (non-commercial) | Custom **Modern Heritage v2.0** design system (Tailwind CSS v4, semantic color tokens) |
| **Visual Identity** | Standard admin dashboard blue | Forest green (`#365648`), warm cream canvas (`#F7F4EB`), gold accent (`#CBA35C`) |
| **Typography & Numerals** | Standard web template fonts | *Fraunces* (editorial headings) + *Inter* + `tabular-nums` for vertically aligned currency columns |
| **Theme & Localization** | Light mode only, hardcoded Indonesian strings | **Light & Dark** modes, full **Indonesian / English** `i18n` (`id.json` / `en.json`) |
| **Cashier Efficiency** | Mouse-driven clicks + EJS partial reloads | Keyboard-first navigation (`Alt+1..4`, `Alt+D`, `Alt+K`, `Enter-Flow`), collapsible sidebar |
| **Receipt Layout & Printing** | Fixed PDFKit template in backend code | Block-based **Visual Receipt Designer** + raw **ESC/P** directly to Windows Print Spooler |
