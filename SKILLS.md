# SKILLS.md — Technical Procedures for `sarasehat-admin`

Catalog of repeatable engineering workflows for AI agents and developers working on `sarasehat-admin`.

---

## 1. Adding a New Feature Module (`src/features/<domain>/`)
1. Define TypeScript interfaces in `src/types/<domain>.ts` matching `sarasehat-api` (`/api/docs-json`).
2. Create **Layer 1 service** in `src/services/<domain>.service.ts` using `apiRequest<T>()` from `src/lib/api-client.ts`.
3. Create **Layer 2 TanStack Query hooks** in `src/hooks/api/use<Domain>.ts`:
   - Export query key constants (e.g. `PRODUCTS_QUERY_KEY`).
   - Use `useQuery` for reads and `useMutation` for writes, calling `queryClient.invalidateQueries()` on success.
4. Build feature components in `src/features/<domain>/components/`:
   - Reuse generic components from `src/components/ui/`.
   - Use `useDebounce` for search inputs.
   - Use `<>...</>` when grouping components without wrapper styling.
5. Create a thin route file in `src/app/<route>/page.tsx` that composes the feature components.
6. Run `npm run typecheck && npm run build`.
7. Record the change in `LOG.md`.

## 2. Handling API Response Contract
- `apiRequest<T>()` expects `{ statusCode, msg: "OK" | "!OK", data: T | null, err: string | string[] | null }`.
- On HTTP error or `msg === "!OK"`, it throws `ApiError` (with `.statusCode`, `.message`, and `.details`).
- Paginated endpoints return `data: { items: T[], meta: { page, limit, total, totalPages } }` — use `PaginatedData<T>` from `src/types/api.ts`.

## 3. Homeserver Deployment Checklist (Staging / Production)
1. Ensure `NEXT_PUBLIC_API_URL` points to the correct HTTPS API domain (Cloudflare Tunnel or Tailscale).
2. Run:
   - Staging: `docker compose -f docker-compose.staging.yml up -d --build` (binds `127.0.0.1:3003`)
   - Production: `docker compose -f docker-compose.prod.yml up -d --build` (binds `127.0.0.1:3000`)
3. Remember: `NEXT_PUBLIC_*` variables are baked at Docker **build time** (passed as `build.args`). Rebuild whenever changing the API URL.
