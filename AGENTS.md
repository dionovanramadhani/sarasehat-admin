# AGENTS.md — `sarasehat-admin`

Mandatory guidelines for AI agents and developers working in the **`sarasehat-admin`** repository.

## 1. Project Context
- **Stack:** Next.js 15 (App Router) + TypeScript + Tailwind CSS 3 + TanStack Query v5 + Lucide Icons
- **Multi-Repo:** This repository is **separate** from `sarasehat-api` and `sarasehat-pos` (not a monorepo).
- **Documentation Language:** English for `PRD.md`, `AGENTS.md`, `SKILLS.md`, and `LOG.md`.

## 2. Non-Negotiable Rules
1. **Reusable Components First**
   - Place generic UI primitives in `src/components/ui/` (`Card`, `Button`, `StatusBadge`, `DataTable`, `Pagination`, `SearchInput`, `Modal`, `ConfirmDialog`, `CurrencyText`).
   - Place feature-specific UI in `src/features/<domain>/components/`.
   - Do **not** duplicate reusable slicing across multiple pages.
2. **Every `page.tsx` Must Be a Server Component (Thin Orchestrator)**
   - **NEVER** add `'use client'` at the top of any `src/app/**/page.tsx` file. Every `page.tsx` must stay a Server Component (ideal for server-side cookie/auth redirects and clean composition).
   - Keep `src/app/**/page.tsx` concise (±20–60 lines). Never dump full Tailwind layouts directly into `page.tsx`.
   - Place interactive UI (hooks, forms, state, TanStack Query) inside child Client Components (`src/features/<domain>/components/`).
   - Split UI by functional responsibility; avoid over-fragmenting trivial 1–2 line single-use elements.
3. **Maximize React Fragments (`<>...</>`)**
   - Use `<>...</>` when grouping elements without needing layout, spacing, or borders.
   - Use `<Fragment key={...}>` inside `.map()` when no wrapper `<div>` is required.
4. **2-Layer API Calls via Custom Hooks (TanStack Query)**
   - **Layer 1 (`src/services/*.service.ts`)**: pure HTTP functions built on `apiRequest()` from `src/lib/api-client.ts` (automatically parses `{ statusCode, msg, data, err }` and sends `credentials: 'include'`).
   - **Layer 2 (`src/hooks/api/use*.ts`)**: custom hooks powered by `@tanstack/react-query` (`useQuery` for GET, `useMutation` for POST/PATCH/DELETE with `invalidateQueries`).
   - **Never** write raw `fetch` or `useState`+`useEffect` data-fetching inside UI components.
   - Always combine live search inputs with `useDebounce` (`src/hooks/useDebounce.ts`, 250–300ms).
5. **No Auto-Commit / No Auto-Push**
   - **By default, DO NOT** run `git commit`, `git push`, or `git init` unless explicitly requested by the user.
6. **Always Update `LOG.md`**
   - Whenever an AI agent creates, modifies, or deletes code/config files, prepend a detailed entry to **`LOG.md`** with date and timestamp (`YYYY-MM-DD HH:mm WIB` / `Asia/Jakarta`).
7. **Brand Palette Consistency**
   - Use semantic Tailwind tokens from `tailwind.config.ts` (`bg-canvas`, `bg-surface`, `border-border`, `text-brand-primary`, `bg-brand-accent`, `status-success/warning/danger`) — do not hardcode random colors.
8. **Environment Files**
   - Never commit `.env`, `.env.development`, `.env.staging`, or `.env.production`.
9. **UI Language (Bahasa Indonesia)**
   - All user-facing UI text (navigation labels, headings, buttons, placeholders, error messages, badges, empty states) **MUST** be written in **Bahasa Indonesia**, while code identifiers and markdown documentation stay in English.

## 3. Key Commands
```bash
npm run dev              # Development server (port 3000)
npm run dev:staging      # Dev server pointing to staging env
npm run build            # Production Next.js build (standalone)
npm run build:staging    # Build with .env.staging
npm run build:prod       # Build with .env.production
npm run typecheck        # TypeScript check without emitting
npm run lint             # ESLint check
```
