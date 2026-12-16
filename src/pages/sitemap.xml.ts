import data from '../data/projects.json';
import { SITE } from '../data/site';

// Plan du site pour Google, généré automatiquement à chaque publication
export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const pages: [string, string[]][] = [
    ['/', []], ['/realisations/', []], ['/offres/', []], ['/contact/', []], ['/mentions-legales/', []],
    ['/etudes-de-cas/club-zanzibar/', ['/portfolio/club-zanzibar/club-zanzibar.webp']],
    ['/etudes-de-cas/herve-bouagnimbeck/', ['/portfolio/herve-bouagnimbeck/herve-bouagnimbeck-logo-signature.webp', '/img/etudes/herve-bouagnimbeck-logo-signature.webp']],
    ['/etudes-de-cas/conceptio/', ['/portfolio/conceptio/conceptio-logo-fond-sombre.webp', '/portfolio/conceptio/conceptio-enseigne-accueil.webp']],
    ['/etudes-de-cas/clean-manu/', ['/portfolio/clean-manu/clean-manu-logotype.webp', '/portfolio/clean-manu/clean-manu-charte-graphique-couverture.webp']],
    ['/etudes-de-cas/spg-bio-crafod-kongo/', ['/portfolio/spg-bio-crafod-kongo/spg-bio-crafod-kongo-logo.webp', '/portfolio/spg-bio-crafod-kongo/spg-bio-crafod-kongo-pancarte-be-the-change.webp']],
    ...data.projects.map((p): [string, string[]] => [`/realisations/${p.slug}/`, p.images.map((m) => m.src)]),
  ];
  const urls = pages.map(([p, imgs]) =>
    `  <url><loc>${SITE.url}${p}</loc><lastmod>${today}</lastmod>${imgs.map((src) => `<image:image><image:loc>${SITE.url}${src}</image:loc></image:image>`).join('')}</url>`
  ).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
