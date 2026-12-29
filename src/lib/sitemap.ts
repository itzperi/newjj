type Page = { url: string; updated: string };
/** Lists live pages. A draft site lists none, because every page is still marked noindex. */
export const sitemap = (base: string, live: Page[], draft: boolean) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${(draft ? [] : live).map((p) => `  <url><loc>${base}${p.url}</loc><lastmod>${p.updated}</lastmod></url>\n`).join('')}</urlset>\n`;
