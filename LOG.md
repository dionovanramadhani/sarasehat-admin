# LOG.md — AI Code Change History (`sarasehat-admin`)

Every code or configuration change made by AI agents **must** be logged here with its date and timestamp (`Asia/Jakarta` / WIB).

---

## 2026-12-26 14:24 WIB — Rename UI Label "Dasbor" to "Dashboard"

**Summary:** Updated the sidebar navigation label and page title from "Dasbor" to "Dashboard".

**Modified files:**
- `src/components/layout/Sidebar.tsx`, `src/features/dashboard/components/DashboardOverview.tsx`.

---

## 2026-12-26 14:23 WIB — Switch Admin UI to Bahasa Indonesia & Fix Independent Sidebar Scroll

**Summary:** Translated all user-facing UI text in `sarasehat-admin` to Bahasa Indonesia, documented the UI language rule in `AGENTS.md`, and fixed the sidebar to stay pinned with its own internal scroll container.

**Modified files:**
- `AGENTS.md` — Added mandatory rule requiring Bahasa Indonesia for all user-facing UI text.
- `src/components/layout/Sidebar.tsx` — Changed sidebar to `h-screen lg:sticky lg:top-0` with `min-h-0 flex-1 overflow-y-auto` on `<nav>` so it scrolls independently from page content, and translated all labels to Bahasa Indonesia.
- `src/components/layout/Topbar.tsx`, `AdminShell.tsx` — Translated labels, statuses, and loading states to Bahasa Indonesia.
- `src/features/dashboard/components/DashboardOverview.tsx` — Translated hero strip, KPI cards, summaries, and upcoming modules to Bahasa Indonesia.
- `src/features/auth/components/LoginForm.tsx` — Translated login headings, labels, placeholders, button, and footer to Bahasa Indonesia.

---

## 2026-12-26 14:20 WIB — Fix Rapid `/dashboard` <-> `/login` Redirect Loop

**Summary:** Fixed an infinite redirect loop caused by Server Components trusting the raw presence of an unvalidated `access_token` cookie while client `AdminShell` redirected back to `/login` on `/auth/me` error without clearing the stale cookie/cache.

**Created / Modified files:**
- `src/lib/server-auth.ts` — Added `getServerSession()` to validate `access_token` against `GET /api/auth/me` on the server (`cache: 'no-store'`).
- `src/app/page.tsx`, `src/app/login/page.tsx`, `src/app/dashboard/page.tsx` — Switched server redirects to use validated `getServerSession()` and pass `initialUser` to `<DashboardOverview />`.
- `src/hooks/api/useAuth.ts` — Added `initialData` support to `useMe()` and cleared auth cache on `onSettled` in `useLogout()`.
- `src/components/layout/AdminShell.tsx` — Guarded client 401 redirect with a ref, clears stale cookie via `authService.logout()` and removes `AUTH_ME_QUERY_KEY` before redirecting to `/login`.
- `src/features/dashboard/components/DashboardOverview.tsx` — Accepted and forwarded `initialUser` to `AdminShell`.

---

## 2026-12-26 14:15 WIB — Enforce Server Component Pages, Auth Redirects, `/dashboard` Route & Login Error UX

**Summary:** Enforced the rule that every `page.tsx` must be a Server Component, added server-side `access_token` cookie redirects between `/` ↔ `/login` ↔ `/dashboard`, redirected successful login to `/dashboard`, and improved inline login error handling.

**Created / Modified files:**
- `AGENTS.md` — Added mandatory rule that every `src/app/**/page.tsx` must be a Server Component.
- `src/app/page.tsx` — Server Component redirecting to `/dashboard` when authenticated or `/login` otherwise.
- `src/app/login/page.tsx` — Server Component redirecting authenticated users to `/dashboard`.
- `src/app/dashboard/page.tsx` — New protected Server Component rendering `<DashboardOverview />`.
- `src/components/layout/Sidebar.tsx` — Updated Dashboard link to `/dashboard`.
- `src/features/auth/components/LoginForm.tsx` — Redirects to `/dashboard` on login success and shows clear inline `role="alert"` error message on invalid credentials.
- `src/lib/api-client.ts` — Safely parses JSON/non-JSON error responses before throwing `ApiError`.

---

## 2026-12-26 14:13 WIB — Revert Login Left Panel to White Background

**Summary:** Reverted the login page's left panel back to a clean white background with the centered official logo.

**Modified files:**
- `src/features/auth/components/LoginForm.tsx` — Restored white left panel with subtle right border.

---

## 2026-12-26 14:12 WIB — Restore Blue Left Panel with Rounded White Logo Card on Login

**Summary:** Restored the Sarasehat Blue gradient background on the login page's left panel and placed only the official logo inside a rounded white card.

**Modified files:**
- `src/features/auth/components/LoginForm.tsx` — Added blue gradient panel + rounded white logo container (`rounded-2xl bg-white p-6 shadow-lg`).

---

## 2026-12-26 14:11 WIB — Simplify Login Left Panel to Show Only Official Logo

**Summary:** Replaced the marketing copy and highlights on the login page's left panel with only the centered official Apotek Sarasehat logo image on a clean white background.

**Created / Modified files:**
- `public/logo-sarasehat.jpg` — Added official Apotek Sarasehat logo asset.
- `src/features/auth/components/LoginForm.tsx` — Simplified left panel to render only the centered logo (and reused the logo on mobile).

---

## 2026-12-26 14:10 WIB — Modern Admin Layout Redesign (App Shell, Dashboard & Split-Screen Login)

**Summary:** Redesigned `sarasehat-admin` with a modern, white-dominant pharmacy layout using reusable `AdminShell`, `Sidebar`, `Topbar`, `BrandLogo`, and `StatCard` components, a 4-KPI dashboard grid with hero banner, and a split-screen login page.

**Created / Modified files:**
- `src/components/ui/BrandLogo.tsx` — Custom Apotek Sarasehat SVG brand mark (supports standard and inverted modes).
- `src/components/ui/StatCard.tsx` — Reusable KPI stat card with tone variants (`primary`, `accent`, `warning`, `danger`).
- `src/components/layout/Sidebar.tsx`, `Topbar.tsx`, `AdminShell.tsx` — Responsive app shell with grouped navigation, active teal indicator, mobile drawer, sticky glassmorphic topbar, live API online dot, user avatar initials, and Logout button.
- `src/features/dashboard/components/DashboardOverview.tsx` — Hero strip, 4 KPI cards (`Total Payables`, `Total Receivables`, `Near ED 180 Days`, `Today's Sales`), Recent Sales empty state, Bills Per Supplier, and planned modules list.
- `src/features/auth/components/LoginForm.tsx` — Modern split-screen login layout (Sarasehat blue brand panel on desktop + crisp white form panel).

---

## 2026-12-26 14:05 WIB — Add Login Page & Dual Auth Session Integration

**Summary:** Added `/login` page, 2-layer auth service/hooks (`useMe`, `useLogin`, `useLogout`), reusable `TextField` component, and session guard + logout button on the dashboard.

**Created / Modified files:**
- `src/types/auth.ts` — `UserRole`, `AuthUser`, `LoginPayload`, `LoginResponse`.
- `src/services/auth.service.ts` — Layer 1 HTTP calls for `/auth/login`, `/auth/logout`, `/auth/me`.
- `src/hooks/api/useAuth.ts` — Layer 2 TanStack Query hooks (`useMe`, `useLogin`, `useLogout`).
- `src/components/ui/TextField.tsx` — Reusable labeled input styled with Apotek Sarasehat focus accent.
- `src/features/auth/components/LoginForm.tsx` & `src/app/login/page.tsx` — Thin login route using React Fragment.
- `src/features/dashboard/components/DashboardOverview.tsx` — Redirects unauthenticated users to `/login`, displays logged-in user + role badge, and adds Logout button.

---

## 2026-12-26 13:50 WIB — Initial Setup of `sarasehat-admin` (Foundation, Theme, Hooks, Docker & Docs)

**Summary:** Initialized the Next.js 15 App Router + TypeScript + Tailwind CSS + TanStack Query admin panel repository (without `git init`) following the Apotek Sarasehat architecture and brand color palette.

**Created files:**
- **Project Config:**
  - `package.json`, `next.config.ts` (`output: 'standalone'`), `tsconfig.json`, `tailwind.config.ts` (brand palette tokens), `postcss.config.mjs`, `.gitignore`.
- **App & Providers (`src/`):**
  - `src/app/globals.css`, `src/app/layout.tsx` (wrapped with `QueryProvider`), `src/app/page.tsx` (thin orchestrator with React Fragment).
  - `src/providers/QueryProvider.tsx` — Global TanStack Query client provider.
  - `src/types/api.ts` — Shared `ApiResponse<T>`, `PaginatedData<T>`, and `HealthData` contracts matching `sarasehat-api`.
  - `src/lib/api-client.ts` — Typed `apiRequest()` wrapper with `credentials: 'include'` (Dual Auth cookie support) and `ApiError`.
  - `src/services/health.service.ts` — Layer 1 API service for `GET /api/health`.
  - `src/hooks/api/useHealth.ts` — Layer 2 TanStack Query custom hook.
  - `src/hooks/useDebounce.ts` — Reusable debounce hook (default `250ms`).
- **UI & Feature Components:**
  - `src/components/ui/Card.tsx`, `src/components/ui/StatusBadge.tsx`, `src/components/ui/Button.tsx` — Reusable primitives styled with the Apotek Sarasehat white-dominant palette.
  - `src/features/dashboard/components/ApiStatusCard.tsx` & `DashboardOverview.tsx` — Initial health-check card and module overview.
- **Docker, Environment & Deployment:**
  - `Dockerfile`, `.dockerignore`, `docker-compose.staging.yml`, `docker-compose.prod.yml`.
  - `.env.example`, `.env.development`, `.env.staging`, `.env.production`.
- **Documentation (English):**
  - `PRD.md`, `AGENTS.md`, `SKILLS.md`, `LOG.md`, `README.md`.
