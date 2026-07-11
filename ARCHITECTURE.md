# Architecture decision: why this project has no backend

This document records the technical review performed before removing the
Express/PostgreSQL/Drizzle backend that the original Replit-generated
project included.

## Findings

| Question | Answer | Evidence |
| --- | --- | --- |
| Is PostgreSQL actually used? | **No** | `DATABASE_URL` was only referenced by the Drizzle client constructor and `drizzle.config.ts`. No route, component, or script ever imported or queried `db`. |
| Is Drizzle ORM necessary? | **No** | The schema file contained **zero tables** — it was the untouched Replit scaffold, with only commented-out example code (`export {}` was the entire real content). |
| Is there an API endpoint that truly requires a backend? | **No** | The Express server exposed exactly one route, `GET /api/healthz`, returning `{ status: "ok" }`. No other routes existed. |
| Is any user data stored permanently? | **No** | The booking form serializes its fields into a message string and opens `https://wa.me/...` (WhatsApp deep link); the contact section links to `mailto:` and `wa.me`. A full search of the frontend for `fetch(`, `axios`, and `/api` returned zero matches. |
| Is the database only present because Replit generated it? | **Yes** | This is Replit's standard `PNPM_WORKSPACE` scaffold — it always provisions Express + Drizzle + Postgres as boilerplate, regardless of whether the app needs them. |
| Which features depend on the backend? | **None** | The health-check endpoint existed only for Replit's own deployment health probes. |
| Which features work as a static site? | **All of them** | Navigation, hero, about, services, portfolio gallery, testimonials, FAQ, booking form (→ WhatsApp), contact (→ WhatsApp/email), footer, floating WhatsApp button — the entire site is client-rendered React with no server dependency. |

## Conclusion

The backend, Drizzle ORM, and PostgreSQL database were unused Replit
boilerplate. They have been removed with **zero functional impact** — every
feature of the site (forms included) works identically because forms never
talked to the backend in the first place; they hand off to WhatsApp/email
links directly from the browser.

## What was removed

- The entire Express API server (`app.ts`, routes, health check)
- Drizzle ORM, `pg`, `drizzle-kit`, `drizzle-zod`
- The empty Drizzle schema scaffold
- The Orval-generated API client/Zod codegen pipeline (`api-spec`,
  `api-zod`, `api-client-react`) — never consumed by the frontend
- `@tanstack/react-query` — imported only as an inert `QueryClientProvider`
  wrapper with no `useQuery`/`useMutation` calls anywhere in the codebase
- 37 unused shadcn/ui components (accordion's siblings like `alert`,
  `avatar`, `carousel`, `chart`, `dropdown-menu`, `tabs`, `sidebar`, etc.)
  and their associated npm packages (`@radix-ui/react-*`, `cmdk`,
  `embla-carousel-react`, `vaul`, `recharts`, `input-otp`,
  `react-resizable-panels`, `next-themes`, `sonner`, `react-icons`) — all
  confirmed via a transitive-import scan to have zero references anywhere
  in the app
- The `use-mobile` hook (only consumed by the now-removed `sidebar`
  component)
- pnpm workspace structure (`client/server/shared` packages, workspace
  root config) — collapsed into a single standard Vite project
- All Replit-specific tooling and files (`.replit`, `.replit-artifact/`,
  `@replit/*` packages, dev banner, runtime error overlay, Cartographer,
  stray `@replit` code comments)

Removing the 37 unused UI components also shrank the production CSS bundle
from 113 KB to 68 KB (gzipped: 18.1 KB → 11.5 KB) with no visual change,
since Tailwind only ships CSS for classes actually referenced in code.

## What was kept

Everything user-facing: all page sections, all Tailwind styling and design
tokens, all Framer Motion animations, all routes (via `wouter`), the
booking form (React Hook Form + Zod validation → WhatsApp), the contact
links, and every image asset.
