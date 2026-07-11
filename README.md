# Makeup Studio by Kareena

A premium luxury bridal makeup artist website for Kareena Madhwani's freelance
makeup brand, based in Indore, Madhya Pradesh.

This is a standard **React + Vite + Express + PostgreSQL** project. It has no
dependency on Replit and can be developed, built, and deployed like any other
Node.js/TypeScript monorepo.

## Folder structure

```
.
├── client/                # React + Vite frontend (the public website)
│   ├── src/
│   │   ├── assets/        # Images used by the site
│   │   ├── components/    # UI components (shadcn/ui) and page sections
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── pages/
│   ├── public/             # Static files served as-is (favicon, robots.txt)
│   ├── index.html
│   └── vite.config.ts
│
├── server/                 # Express API backend
│   ├── src/
│   │   ├── routes/         # Express routers (e.g. /api/healthz)
│   │   ├── lib/             # Logger, etc.
│   │   ├── app.ts           # Express app setup
│   │   └── index.ts         # Entry point (loads env vars, starts the server)
│   └── build.mjs            # esbuild bundling script
│
├── shared/                  # Code shared between client and server
│   ├── src/
│   │   ├── api/              # Zod schemas for API request/response types
│   │   └── db/                # Drizzle ORM client + schema definitions
│   └── drizzle.config.ts
│
├── package.json              # Root workspace scripts
├── pnpm-workspace.yaml
├── .env.example
└── README.md
```

## Prerequisites

- Node.js 20+ (Node 24 recommended)
- [pnpm](https://pnpm.io/) (`npm install -g pnpm`)
- A PostgreSQL database (local install, Docker, or a hosted instance)

## 1. Install dependencies

```bash
pnpm install
```

This installs dependencies for the `client`, `server`, and `shared` workspace
packages in one step.

## 2. Configure environment variables

Copy the example env file and fill in your own values:

```bash
cp .env.example .env
```

| Variable       | Used by | Description                                                            |
| -------------- | ------- | ------------------------------------------------------------------------ |
| `DATABASE_URL` | server  | PostgreSQL connection string, e.g. `postgresql://user:pass@localhost:5432/db` |
| `PORT`         | server  | Port the Express API listens on (default `3000`)                        |
| `BASE_PATH`    | server  | Informational base path for the API (default `/`)                       |
| `NODE_ENV`     | server  | `development` or `production`                                           |
| `LOG_LEVEL`    | server  | pino log level (default `info`)                                         |
| `CLIENT_PORT`  | client  | Port the Vite dev server listens on (default `5173`)                    |
| `API_URL`      | client  | URL the Vite dev server proxies `/api/*` requests to                    |

## 3. Set up PostgreSQL

Create a database and point `DATABASE_URL` at it. Then push the Drizzle
schema (currently an empty scaffold — add tables in
`shared/src/db/schema/index.ts` as the app grows):

```bash
pnpm run db:push
```

## 4. Run in development

Run both the frontend and backend together from the repo root:

```bash
pnpm dev
```

- Frontend (Vite dev server): http://localhost:5173
- Backend (Express API): http://localhost:3000/api/healthz

The Vite dev server proxies any `/api/*` request to the Express server, so
the frontend can call relative `/api/...` URLs in both development and
production.

You can also run each side independently:

```bash
pnpm run dev:client   # just the frontend
pnpm run dev:server   # just the backend
```

## 5. Production build

```bash
pnpm run build
```

This runs a full typecheck, builds the static frontend into `client/dist`,
and bundles the backend into `server/dist`. To start the production server
(which also serves the built frontend as static files, with SPA fallback
routing):

```bash
pnpm run start
```

The server will be available on the `PORT` from your `.env` file (default
`3000`), serving both the API (`/api/*`) and the website.

## Other scripts

| Command              | Description                                   |
| --------------------- | ---------------------------------------------- |
| `pnpm run typecheck`  | Typecheck all workspace packages               |
| `pnpm run lint`       | Run lint scripts (if/when configured)          |
| `pnpm run db:push`    | Push the Drizzle schema to your database       |

## Notes

- The frontend is a fully static, client-rendered site (built with Vite +
  React + Tailwind CSS + shadcn/ui). Contact and booking forms hand off to
  WhatsApp/email links rather than posting to the backend.
- The backend currently only exposes a health check endpoint
  (`GET /api/healthz`) plus a ready-to-use PostgreSQL/Drizzle setup, so it's
  easy to add real API routes and database tables as the project grows.
- This project was migrated from a Replit-generated scaffold. All
  Replit-specific tooling (dev banner, runtime error overlay, Cartographer,
  `.replit` config, `@replit/*` packages) has been removed.
