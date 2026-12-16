/** A path inside the site, under its base (the GitHub Pages sub-path, or / on its own domain). */
export const u = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

/** The site's own pages, for the header and links. */
export const pages = {
  home: '/',
  features: '/features/',
  homelab: '/homelab/',
  organisations: '/organisations/',
  pricing: '/pricing/',
  download: '/download/',
  accessibility: '/accessibility/',
} as const;

/** Until launch, ask search engines not to index the site. Set LAUNCHED=1 in the workflow to launch. */
export const launched = import.meta.env.LAUNCHED === '1' || process.env.LAUNCHED === '1';

export const CONTACT = 'https://onecomet.co.nz/contact';
