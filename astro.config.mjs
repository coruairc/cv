import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Defaults target GitHub Pages (https://coruairc.github.io/cv/).
// Other hosts served from the domain root (e.g. Surge) override via env:
//   SITE_URL=https://cein-orourke.surge.sh BASE_PATH=/ npm run build
const site = process.env.SITE_URL || 'https://coruairc.github.io';
const rawBase = process.env.BASE_PATH || '/cv/';

// Normalize the base to always start and end with "/" ("/" stays "/").
const trimmed = rawBase.replace(/^\/+|\/+$/g, '');
const base = trimmed === '' ? '/' : `/${trimmed}/`;

export default defineConfig({
  site,
  base,
  integrations: [tailwind()],
});
