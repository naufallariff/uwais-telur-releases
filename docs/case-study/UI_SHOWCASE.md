# UI Showcase — Uwais Telur `v1.1.0` (`Express.js + EJS + NiceAdmin`)

User interface documentation for the initial web version of **Uwais Telur (`uwais-telur-old-pos`)**, built with the **NiceAdmin (Bootstrap 5)** template, **EJS Server-Side Rendering**, **Select2**, and **jQuery AJAX**.

> **Screenshot Capture Notes:** All 10 UI screenshots were captured at widescreen desktop resolution (`1920 x 1080`) using a synthetic demo database and are stored in [`screenshots/`](screenshots/).

---

## Module & Route Summary

| # | Module / Route | EJS View File | Key UI Features | Screenshot |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Admin Login** (`/login`) | `frontend/views/auth/login.ejs` | Session-based authentication (`express-session`), Bootstrap validation (`needs-validation`), flash error alerts. | [`screenshots/01-login.png`](screenshots/01-login.png) |
| 2 | **Sales List** (`/`) | `frontend/views/sales/index.ejs` & `_table.ejs` | Real-time AJAX search, page size selector (`5`/`10`/`20`/`50`), Excel export button, customer picker modal (Select2) + quick-add customer, status badges (`Lunas` / `Belum Lunas`), pagination. | [`screenshots/02-sales-index.png`](screenshots/02-sales-index.png) |
| 3 | **Sales Detail** (`/details/:id`) | `frontend/views/sales/details.ejs` | Customer info, dynamic order line table (add/edit/delete item rows with auto-subtotal), installment payment history & input modal, Preview & Print Receipt buttons. | [`screenshots/03-sales-detail.png`](screenshots/03-sales-detail.png) |
| 4 | **PDF Receipt Preview** (`/nota-preview/:id`) | Generated via `PDFKit` | Portrait A4 invoice preview with store header, customer details, itemized breakdown, grand total, payment transfer details, and signature block. | [`screenshots/04-sales-receipt-pdf.png`](screenshots/04-sales-receipt-pdf.png) |
| 5 | **Purchases List** (`/purchases`) | `frontend/views/purchases/index.ejs` & `_table.ejs` | Supplier Purchase Order list with AJAX search & pagination, Excel export, and supplier picker/quick-add modal. | [`screenshots/05-purchases-index.png`](screenshots/05-purchases-index.png) |
| 6 | **Purchase Detail** (`/purchases/details/:id`) | `frontend/views/purchases/details.ejs` | Supplier info, purchase line items (automatically increments item stock), supplier payment recording, and purchase invoice preview. | [`screenshots/06-purchases-detail.png`](screenshots/06-purchases-detail.png) |
| 7 | **Inventory Items** (`/items`) | `frontend/views/items/index.ejs`, `_table.ejs`, `details.ejs` | Egg inventory table (code, type, supplier, stock, buy price, sell price, unit), add-item modal, and detail edit/delete page. | [`screenshots/07-items-index.png`](screenshots/07-items-index.png) |
| 8 | **Customers Directory** (`/customers`) | `frontend/views/customers/index.ejs`, `_table.ejs`, `details.ejs` | Wholesale/retail customer directory, AJAX search & pagination, add-customer modal with phone pattern validation. | [`screenshots/08-customers-index.png`](screenshots/08-customers-index.png) |
| 9 | **Suppliers Directory** (`/suppliers`) | `frontend/views/suppliers/index.ejs`, `_table.ejs`, `details.ejs` | Egg farm/supplier directory with full CRUD and paginated search. | [`screenshots/09-suppliers-index.png`](screenshots/09-suppliers-index.png) |
| 10 | **Admins Management** (`/admins`) | `frontend/views/admins/index.ejs`, `_table.ejs`, `details.ejs` | Cashier/admin account management with Superadmin protection (`A00000001`) and active admin password confirmation modal for sensitive changes. | [`screenshots/10-admins-index.png`](screenshots/10-admins-index.png) |

---

## Inline Visual Gallery (`1920 x 1080`)

### 1. Admin Login (`/login`)
![v1.1.0 Admin Login](screenshots/01-login.png)

### 2. Sales List (`/`)
![v1.1.0 Sales List](screenshots/02-sales-index.png)

### 3. Sales Detail (`/details/:id`)
![v1.1.0 Sales Detail](screenshots/03-sales-detail.png)

### 4. PDF Receipt Preview (`/nota-preview/:id`)
![v1.1.0 PDF Receipt Preview](screenshots/04-sales-receipt-pdf.png)

### 5. Purchases List (`/purchases`)
![v1.1.0 Purchases List](screenshots/05-purchases-index.png)

### 6. Purchase Detail (`/purchases/details/:id`)
![v1.1.0 Purchase Detail](screenshots/06-purchases-detail.png)

### 7. Inventory Items (`/items`)
![v1.1.0 Inventory Items](screenshots/07-items-index.png)

### 8. Customers Directory (`/customers`)
![v1.1.0 Customers Directory](screenshots/08-customers-index.png)

### 9. Suppliers Directory (`/suppliers`)
![v1.1.0 Suppliers Directory](screenshots/09-suppliers-index.png)

### 10. Admins Management (`/admins`)
![v1.1.0 Admins Management](screenshots/10-admins-index.png)

---

## Interface Design Notes (`v1.1.0` vs. `v2.0.0`)

- **`v1.1.0` (`uwais-telur-old-pos`):** Relies on a generic admin template (**NiceAdmin Bootstrap 5**) with a standard sidebar layout, EJS partial-based responsive tables, and jQuery/Select2 modal interactions—well-suited for rapid requirement validation during *Rapid Application Development (RAD)*.
- **`v2.0.0` (`uwais-telur`):** Redesigned from the ground up with the custom **Modern Heritage v2.0** design system (forest green `#365648`, warm cream `#F7F4EB`, gold accent `#CBA35C`, *Fraunces + Inter* typography with `tabular-nums` for aligned currency columns, Light/Dark mode, and keyboard-first `Enter-Flow` navigation for cashiers).
