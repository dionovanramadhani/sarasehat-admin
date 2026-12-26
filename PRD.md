# PRD — Apotek Sarasehat Admin Panel (`sarasehat-admin`)

**Status:** Draft v1 (Foundation Ready)  
**Timezone:** `Asia/Jakarta` (WIB)  
**Currency:** `IDR` (Indonesian Rupiah)  
**Backend API:** `sarasehat-api` (separate repository, OpenAPI spec at `/api/docs-json`)

---

## 1. Purpose

`sarasehat-admin` is the web-based back-office panel for **Apotek Sarasehat** to manage master data, stock & expiry batches, supplier purchase invoices, customer/doctor records, GPOS imports, and operational dashboards.

---

## 2. Core Modules (MVP — Phase 1)

- **Authentication (Dual Auth)**
  - Login / logout using `sarasehat-api` `HttpOnly` cookie (`access_token`) via `credentials: 'include'`.
  - Role-aware UI for **`SUPER_ADMIN`**, **`OWNER`**, and **`CASHIER`** (note: primary back-office users are `SUPER_ADMIN` and `OWNER`).
- **Dashboard (`/`)**
  - `Total Payables` (Hutang), `Total Receivables` (Piutang), `Near ED Alerts` (< 180 / 90 / 30 days), `Recent Sales Summary`, `Total Bills Per Supplier`, and **Negative Stock Warning** indicator.
- **Master Products & Units (`/products`, `/units`)**
  - Searchable/paginated table (`PLU`, `SKU`, `Barcode`, `Name`, `Type`, `Rack Location`, `Stock`, `Price`).
  - Multi-level unit conversions (`BOX -> STR -> KAPLET`).
  - Multi-tier selling prices (default `isTaxIncluded = false` / raw price).
  - Batch/ED toggle (`isBatchTracked`) and dual stock display (largest + base unit).
- **Inventory & Stock Ledger (`/inventory`)**
  - Batch/ED view (FEFO ordering), Near ED filter, stock adjustments, and full `StockMovement` history (highlighting negative balances).
- **Purchase Invoices (`/purchases`)**
  - Create/list supplier invoices supporting **Non-PKP**, **PKP Exclude Tax**, and **PKP Include Tax**.
  - Fields matching operational workflow: `Supplier`, `PKP Status`, `Location`, `Supplier Invoice No.`, `Supplier Invoice Total`, `Price Includes Tax`, line items with `Description`, `Qty`, `Unit`, `Unit Price`, `Discount (RP/%)`, `Batch Number`, `Expiry Date`.
- **Customers, Doctors & Suppliers (`/customers`, `/doctors`, `/suppliers`)**
  - Full CRUD matching GPOS customer fields (`Code`, `Type`, `Name`, `Address`, `Phone`, `Balance`, `Gender`, `Birth Date`), doctor list, and supplier `PKP`/`NPWP` flags.
- **Sales History (`/sales`)**
  - View POS transactions, filter by status (`BILLED`, `HOLD`, `VOID`) & payment status, and allow `SUPER_ADMIN`/`OWNER` to void transactions.
- **GPOS Excel/CSV Import (`/imports`)**
  - Upload `.xlsx` / `.csv` files for **Products** and **Customers**, preview/validate rows, and inspect import history (`ImportLog`).
- **Users & Settings (`/users`, `/settings`)**
  - `SUPER_ADMIN` only for user/role management; `OWNER` has read-only access to `SystemSetting` (`defaultTaxRate`, `defaultPriceTaxIncluded`, `allowNegativeStock`, `locationName`, `timezone`).

---

## 3. Design System (White-Dominant Brand Palette)

Derived from the **Apotek Sarasehat** logo (70% white/neutral — 20% blue — 10% teal):
- **Canvas / Surface / Border:** `#F8FAFC` / `#FFFFFF` / `#E2E8F0`
- **Text:** Primary `#0F172A`, Secondary `#475569`, Muted `#94A3B8`
- **Brand Primary (Sarasehat Blue):** `#325FA0` (hover `#274C82`, soft `#EDF2FA`)
- **Brand Accent (Apotek Teal):** `#3DAE95` (hover `#2F947E`, soft `#E9F7F4`)
- **Semantic Status:**
  - Success / Paid: `#2F947E` on `#E9F7F4`
  - Warning / Near ED / Partial: `#B45309` on `#FEF3C7`
  - Danger / Expired / Negative Stock / Void: `#DC2626` on `#FEE2E2`
