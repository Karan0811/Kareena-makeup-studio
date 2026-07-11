# Makeup Studio by Kareena

A premium luxury bridal makeup artist website for Kareena Madhwani's
freelance makeup brand, based in Indore, Madhya Pradesh.

This is a **100% static React + Vite site**. There is no backend, no
database, and no server-side code of any kind — see [`ARCHITECTURE.md`](./ARCHITECTURE.md)
for the full analysis of why the previous Express/PostgreSQL backend was
removed.

## Folder structure

```
.
├── .github/workflows/deploy.yml   # GitHub Pages deploy workflow
├── src/
│   ├── assets/                    # Images used by the site
│   ├── components/
│   │   ├── sections/              # Page sections (Hero, Portfolio, etc.)
│   │   └── ui/                    # shadcn/ui components actually used
│   ├── hooks/
│   ├── lib/
│   └── pages/
├── public/                        # Static files served as-is
├── index.html
├── vite.config.ts
└── package.json
```

## Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io/) (`npm install -g pnpm`)

## Local development

```bash
pnpm install
pnpm dev
```

Open http://localhost:5173.

## Production build

```bash
pnpm run build      # outputs static files to dist/
pnpm run preview    # locally preview the production build
```

## Other scripts

| Command             | Description                        |
| -------------------- | ----------------------------------- |
| `pnpm run typecheck` | Typecheck the project (0 errors)   |
| `pnpm run build`     | Production build to `dist/`        |

## Environment variables

None are required. Two optional variables exist purely for local
convenience (see `.env.example`):

| Variable    | Default | Purpose                                             |
| ----------- | ------- | ---------------------------------------------------- |
| `PORT`      | `5173`  | Local dev/preview server port                        |
| `BASE_PATH` | `/`     | Sub-path to build under (set automatically in CI for GitHub Pages project sites) |

## Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for the full platform comparison and
step-by-step GitHub Pages setup (already configured in this repo — just
push to `main` and enable Pages).
