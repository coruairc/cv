# Céin O'Rourke — CV Site

Static CV / portfolio built with **Astro 4** and **Tailwind CSS**. Terminal-noir aesthetic.

**Live URLs:**

- GitHub Pages: https://coruairc.github.io/cv/
- Surge.sh: https://cein-orourke.surge.sh/

## Local development

```bash
npm install
npm run dev
```

- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build

Configured with defaults for GitHub Pages:

- `site`: `https://coruairc.github.io`
- `base`: `/cv/`

Both can be overridden with environment variables for hosts served from the domain root:

```bash
SITE_URL=https://cein-orourke.surge.sh BASE_PATH=/ npm run build
```

All asset and navigation links use `import.meta.env.BASE_URL`.

## GitHub Pages setup

1. Push this repo to GitHub (e.g. `coruairc/cv` or any repo you want to publish under `/cv/`).
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually).

The workflow (`.github/workflows/deploy.yml`) installs dependencies, builds the site, uploads the Pages artifact, and deploys.

## Privacy

The public page includes email and LinkedIn only. Phone, date of birth, address, nationality, and driving licence are not shown on the HTML page.

## Surge.sh setup

The workflow (`.github/workflows/deploy-surge.yml`) runs on pushes to `main` and via manual dispatch. It builds with `SITE_URL=https://cein-orourke.surge.sh` and `BASE_PATH=/`, then publishes `dist/` to `cein-orourke.surge.sh`.

It needs one repository secret, **Settings → Secrets and variables → Actions → New repository secret**:

- `SURGE_TOKEN` — a Surge token. Create one on your machine with `surge login`, then `surge tokens add --domain cein-orourke.surge.sh -m "github actions"`. The current Surge CLI authenticates with this token alone; `SURGE_LOGIN` is not used.

If `SURGE_TOKEN` is missing, the workflow fails with a clear error before deploying.
