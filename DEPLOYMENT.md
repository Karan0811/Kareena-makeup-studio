# Deployment

This is a fully static site (HTML/CSS/JS + images). It can be hosted for
free on any static host. No server, database, or environment secrets are
required.

## Platform comparison

| Platform | Cost | Setup effort | Custom domain | Build minutes | Notes |
| --- | --- | --- | --- | --- | --- |
| **GitHub Pages** | Free | Low — one workflow file (already added) | Free, via CNAME | 2,000 min/mo (public repos: unlimited) | Simplest if your code already lives on GitHub. No extra account/service needed. |
| **Cloudflare Pages** | Free | Low — connect repo, auto-detects Vite | Free | Unlimited | Fastest global CDN, generous free tier, slightly more setup (separate account/dashboard). |
| **Vercel** | Free | Low — connect repo, auto-detects Vite | Free | 6,000 min/mo (hobby) | Great DX and preview deployments per PR, but another third-party account and slightly more geared toward Next.js-style projects. |

### Recommendation: GitHub Pages

Since the project already lives in a GitHub repository, GitHub Pages is the
simplest option — it needs no third-party account, no dashboard
configuration, and no linking of an external service. A GitHub Actions
workflow (`.github/workflows/deploy.yml`) is already included and will
build and deploy the site automatically on every push to `main`.

Cloudflare Pages and Vercel are excellent alternatives if you want preview
deployments for pull requests or a slightly faster global CDN — either
would work equally well with zero code changes (just connect the repo and
set the build command to `pnpm run build` with output directory `dist`).

## Deploying to GitHub Pages (already configured)

1. Push this repository to GitHub (if it isn't already there).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push (or merge) to the `main` branch. The included workflow
   (`.github/workflows/deploy.yml`) will:
   - Install dependencies with pnpm
   - Automatically detect whether this is a project site
     (`https://<user>.github.io/<repo>/`) or a user/org root site
     (`https://<user>.github.io/`, i.e. a repo literally named
     `<user>.github.io`) and set `BASE_PATH` accordingly — no manual
     configuration needed
   - Run `pnpm run build`
   - Deploy the `dist/` folder to Pages
5. After the workflow finishes (check the **Actions** tab), your site is
   live at the URL shown in **Settings → Pages**.

No environment variables or secrets need to be set — the workflow uses only
the built-in `GITHUB_TOKEN` permissions already declared in the workflow
file.

### Custom domain on GitHub Pages

Add a `CNAME` file to `public/` containing your domain (e.g.
`makeupstudiobykareena.com`), then configure your DNS as GitHub's docs
describe. When using a custom domain, `BASE_PATH` should be `/` — edit the
workflow's base-path step accordingly (a custom domain always serves from
the root, regardless of repo name).

## Deploying to Cloudflare Pages (alternative)

1. Push the repo to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages →
   Connect to Git**, select the repo.
3. Build settings:
   - Framework preset: **Vite**
   - Build command: `pnpm run build`
   - Build output directory: `dist`
4. Deploy. No environment variables are required.

## Deploying to Vercel (alternative)

1. Push the repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo.
3. Vercel auto-detects Vite; confirm build command `pnpm run build` and
   output directory `dist`.
4. Deploy. No environment variables are required.
