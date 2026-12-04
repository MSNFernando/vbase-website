/**
 * The newest vBase release, read from MSNFernando/vbase-releases when the site is built.
 * Only vBase itself counts (tags like v2026.1.2 with a vbase-<version>.img.xz); the
 * releases for images such as Mailpit or the Samba DC are skipped. If GitHub can't be
 * reached, the build uses the last known release below rather than failing.
 */
export interface Release { version: string; date: string; file: string; size: string; url: string; imageUrl: string | null }

const FALLBACK: Release = {
  version: '2026.1.2', date: '2 Dec 2026', file: 'vbase-2026.1.2.img.xz', size: '1.6 GiB',
  url: 'https://github.com/MSNFernando/vbase-releases/releases/tag/v2026.1.2', imageUrl: null,
};

const gib = (bytes: number) => `${(bytes / 2 ** 30).toFixed(1)} GiB`;
const day = (iso: string) => new Date(iso).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Pacific/Auckland' });

export async function latestRelease(): Promise<Release> {
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'vbase-website-build' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const r = await fetch('https://api.github.com/repos/MSNFernando/vbase-releases/releases?per_page=50', { headers });
    if (!r.ok) throw new Error(`GitHub said ${r.status}`);
    const all = (await r.json()) as any[];
    for (const rel of all) {
      const m = /^v(\d{4}\.\d+\.\d+)$/.exec(rel.tag_name);
      if (!m || rel.draft || rel.prerelease) continue;
      const img = (rel.assets as any[]).find(a => a.name === `vbase-${m[1]}.img.xz`);
      if (!img) continue;
      return { version: m[1], date: day(rel.published_at), file: img.name, size: gib(img.size), url: rel.html_url, imageUrl: img.browser_download_url };
    }
    throw new Error('no vBase release found');
  } catch (e) {
    console.warn(`[release] using ${FALLBACK.version}: ${(e as Error).message}`);
    return FALLBACK;
  }
}
