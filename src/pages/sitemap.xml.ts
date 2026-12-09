import data from '../data/projects.json';
import { SITE } from '../data/site';

// Plan du site pour Google, généré automatiquement à chaque publication
export function GET() {
  const pages = ['/', '/realisations/', '/offres/', '/contact/', ...data.projects.map((p) => `/realisations/${p.slug}/`)];
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages.map((p) => `  <url><loc>${SITE.url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
