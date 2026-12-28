/* Writes index.html (Italian) and en/index.html (English) from src/. No dependencies: node build.mjs */
import { mkdirSync, writeFileSync } from 'node:fs';
import { it, en, SITE } from './src/content.mjs';
import { page } from './src/template.mjs';

const out = (f, s) => writeFileSync(new URL(f, import.meta.url), s);
mkdirSync(new URL('en/', import.meta.url), { recursive: true });
out('index.html', page(it));
out('en/index.html', page(en));
const alt = `<xhtml:link rel="alternate" hreflang="it" href="${SITE}/"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}/en/"/>`;
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<url><loc>${SITE}/</loc>${alt}</url>
<url><loc>${SITE}/en/</loc>${alt}</url>
</urlset>
`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('built index.html, en/index.html, sitemap.xml, robots.txt');
