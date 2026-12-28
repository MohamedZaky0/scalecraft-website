/* Writes the home page and one page per system, in Italian and English, from src/. No dependencies: node build.mjs */
import { mkdirSync, writeFileSync } from 'node:fs';
import { it, en, SITE } from './src/content.mjs';
import { page, systemPage, systemPath } from './src/template.mjs';
import { systems } from './src/systems.mjs';

const out = (f, s) => writeFileSync(new URL(f, import.meta.url), s);
mkdirSync(new URL('en/', import.meta.url), { recursive: true });
out('index.html', page(it));
out('en/index.html', page(en));
const urls = [{ it: '/', en: '/en/' }];
for (const s of systems) {
  const p = { it: systemPath(s, 'it'), en: systemPath(s, 'en') };
  urls.push(p);
  for (const c of [it, en]) {
    mkdirSync(new URL('.' + p[c.lang], import.meta.url), { recursive: true });
    out('.' + p[c.lang] + 'index.html', systemPage(c, s));
  }
}
const entry = (p) => ['it', 'en'].map((l) => `<url><loc>${SITE}${p[l]}</loc><xhtml:link rel="alternate" hreflang="it" href="${SITE}${p.it}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}${p.en}"/></url>`).join('\n');
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(entry).join('\n')}
</urlset>
`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`built ${urls.length * 2} pages, sitemap.xml, robots.txt`);
