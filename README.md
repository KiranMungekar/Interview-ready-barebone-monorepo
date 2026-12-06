# Interview-Ready TypeScript Full-Stack Starter

Barebone, zero-friction **pnpm workspace monorepo** built for live coding interviews across **Full-Stack**, **Backend + DB**, or **Frontend-only** rounds using a **local PostgreSQL** instance.

## Stack
- **Frontend (`apps/web`):** React 19, Vite, TypeScript, Tailwind CSS, Vitest + React Testing Library
- **Backend (`apps/api`):** Node.js, Express, TypeScript (`tsx` watch + `tsdown` bundler), Zod, Vitest + Supertest
- **Database:** Local PostgreSQL + Prisma ORM (with cross-platform DB auto-creation & isolated test DB)
- **Shared (`packages/shared`):** Live TypeScript DTOs & Zod schemas (zero build step)

## Quick Start (First-Time Setup)
```bash
cp .env.example .env
pnpm install
pnpm db:init       # Creates interview_starter & interview_starter_test DBs, pushes schema, seeds data
pnpm preflight     # Verifies Postgres reachability and ports 4000 / 5173
```

## Interview Execution Modes
| Mode | Command | Notes |
| :--- | :--- | :--- |
| **Full-Stack (FE + BE + DB)** | `pnpm dev:full` | Starts API (`:4000`) + Web (`:5173` with `/api` proxy) concurrently |
| **Backend + DB Only** | `pnpm dev:api` | Starts API (`:4000`); test via `apps/api/requests.http` or `pnpm test:api` |
| **Frontend Only (Live Proxy)** | `pnpm dev:web` | Starts Vite (`:5173`) |
| **Frontend Only (Mock Mode)** | `VITE_USE_MOCK_API=true pnpm dev:web` | Uses `localStorage`-backed mock adapter with zero backend/DB required |
| **Reset & Re-seed DB** | `pnpm db:reset` | Wipes tables, reapplies Prisma schema, and runs `seed.ts` |
| **Sync Schema Changes** | `pnpm db:sync` | Runs `prisma db push && prisma generate` after editing `schema.prisma` |

## Resetting Between Practice Runs & Live Interviews
Commit your baseline once (`git init && git add . && git commit -m "baseline" && git tag baseline`). Before an interview:
```bash
git reset --hard baseline && git clean -fd && pnpm db:reset && pnpm preflight
```
