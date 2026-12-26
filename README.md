# Apotek Sarasehat — Admin Panel (`sarasehat-admin`)

Back-office Admin Panel for **Apotek Sarasehat**, built with **Next.js 15 (App Router), TypeScript, Tailwind CSS, and TanStack Query**.

> **Note:** This repository is **separate** from `sarasehat-api` and `sarasehat-pos`.  
> See [PRD.md](./PRD.md), [AGENTS.md](./AGENTS.md), [SKILLS.md](./SKILLS.md), and [LOG.md](./LOG.md) for specifications and rules.

---

## Quick Start (Development)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Verify `.env.development`:
   ```env
   NEXT_PUBLIC_APP_ENV=development
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   ```
   *(Update the port if your local `sarasehat-api` runs on a different port.)*
3. Start the dev server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

## Scripts

```bash
npm run dev              # Development (port 3000)
npm run dev:staging      # Dev using .env.staging
npm run build            # Standalone Next.js production build
npm run build:staging    # Build using .env.staging
npm run build:prod       # Build using .env.production
npm run typecheck        # TypeScript check
npm run lint             # ESLint check
```

## Homeserver Deployment (Docker)

`NEXT_PUBLIC_API_URL` is injected at Docker build time via `build.args`:

```bash
# Staging (127.0.0.1:3003 -> container 3000)
NEXT_PUBLIC_API_URL=https://api-stg.<your-domain>/api docker compose -f docker-compose.staging.yml up -d --build

# Production (127.0.0.1:3000 -> container 3000)
NEXT_PUBLIC_API_URL=https://api.<your-domain>/api docker compose -f docker-compose.prod.yml up -d --build
```
