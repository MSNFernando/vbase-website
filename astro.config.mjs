// @ts-check
import { defineConfig } from 'astro/config';

// The site's address. SITE and BASE can override it, e.g. to preview under a sub-path.
export default defineConfig({
  site: process.env.SITE ?? 'https://vbase.onecomet.co.nz',
  base: process.env.BASE ?? '/',
  trailingSlash: 'always',
});
