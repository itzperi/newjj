// Checks a built site. `npm run check` checks the live build, `npm run check:drafts` the drafts build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { sitemap } from '../src/lib/sitemap.ts';
import { allPages, livePages, whatsappFor } from '../src/config/pages.ts';
import { site } from '../src/config/site.ts';
import services from '../src/data/services.json' with { type: 'json' };
import { projects } from '../src/data/projects.ts';

const DIST = process.env.DIST ?? 'dist';
const drafts = DIST === 'dist-drafts';
const expected = drafts ? allPages : livePages;

const dirs = readdirSync(DIST, { recursive: true, encoding: 'utf8' }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('/index.html')).map((f) => `/${f.slice(0, -'index.html'.length)}`);
const pages = new Map<string, string>([['/', `${DIST}/index.html`], ...dirs.map((d) => [d, `${DIST}${d}index.html`] as [string, string])].map(([u, f]) => [u, readFileSync(f, 'utf8')]));
const text = (h: string) => h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const get = (h: string, re: RegExp) => (h.match(re)?.[1] ?? '').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const each = (f: (h: string, u: string) => void) => { for (const [u, h] of pages) f(h, u); };

test('exactly the pages that are ready are built', () => assert.deepEqual([...pages.keys()].sort(), expected.map((p) => p.url).sort()));
test('one H1, right title and description lengths, no repeats', () => {
  const seen = new Set<string>();
  each((h, u) => {
    assert.equal(h.match(/<h1/g)?.length, 1, u);
    const t = get(h, /<title>([^<]*)/), d = get(h, /name="description" content="([^"]*)/);
    assert.ok(t.length >= 45 && t.length < 60, `${u} title ${t.length}`);
    assert.ok(d.length >= 120 && d.length < 155, `${u} description ${d.length}`);
    assert.ok(!seen.has(t) && !seen.has(d), u); seen.add(t).add(d);
    assert.equal(get(h, /rel="canonical" href="([^"]*)/), `https://factoryshedquote.com${u}`);
  });
});
test('guide answers are 40 to 60 words', () => each((h, u) => {
  if (allPages.find((p) => p.url === u)!.kind === 'info') return;
  const n = text(h.match(/class="intro"[^>]*>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/)![1]).trim().split(' ').length;
  assert.ok(n >= 40 && n <= 60, `${u} ${n} words`);
}));
test('every internal link, file and anchor exists', () => each((h, u) => {
  for (const [, href] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:|data:)/.test(href)) continue;
    const [path, hash] = href.split('#');
    const target = path || u;
    assert.ok(pages.has(target) || existsSync(`${DIST}${target}`), `${u} -> ${href}`);
    if (hash) assert.ok((pages.get(target) ?? '').includes(`id="${hash}"`), `${u} -> ${href}`);
  }
}));
test('heading levels never skip', () => each((h, u) => {
  let prev = 0; for (const [, n] of h.matchAll(/<h([1-6])/g)) { assert.ok(+n <= prev + 1, `${u} h${prev} to h${n}`); prev = +n; }
}));
test('structured data is valid and only the agreed types', () => each((h, u) => {
  const g = JSON.parse(get(h, /application\/ld\+json">([\s\S]*?)<\/script>/))['@graph'];
  const types = g.map((x: any) => x['@type']);
  assert.deepEqual(types.slice(0, 2), ['Organization', 'WebSite']);
  assert.equal(types.includes('BreadcrumbList'), u !== '/');
  const { kind, updated } = allPages.find((p) => p.url === u)!;
  assert.equal(types.includes('Service'), kind === 'service' || kind === 'town' || kind === 'offer', u);
  assert.equal(types.includes('Article'), kind === 'guide', u);
  assert.equal(types.length, u === '/' ? 2 : kind === 'info' ? 3 : 4, u);
  const org = g[0];
  assert.equal(org.name, 'Hosur Shed Works');
  assert.equal(org.alternateName, 'Factory Shed Quote');
  assert.equal(g[1].name, 'Factory Shed Quote');
  assert.equal(org.address.postalCode, '635109');
  assert.ok(text(h).includes(org.description), `${u} description is visible`);
  const h1 = text(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)![1]).trim();
  for (const x of g) {
    if (x['@type'] === 'Service') assert.equal(x.name, h1, u);
    if (x['@type'] === 'Article') { assert.equal(x.headline, h1, u); assert.equal(x.dateModified, updated, u); }
  }
  assert.doesNotMatch(JSON.stringify(g), /\[[A-Z ]+\]|TODO|undefined/);
}));
test('live pages can be listed; drafts, preview links and the 404 page cannot', () => {
  const map = readFileSync(`${DIST}/sitemap.xml`, 'utf8');
  const locs = [...map.matchAll(/<loc>([^<]+)/g)].map((m) => m[1]).sort();
  assert.deepEqual(locs, drafts ? [] : livePages.map((p) => site.url + p.url).sort());
  each((h, u) => {
    assert.match(h, drafts ? /name="robots" content="noindex/ : /name="robots" content="index, follow/, u);
    assert.equal(/class="draft"/.test(h), drafts, u);
    assert.match(text(h), /Run by Periyanan P\./, u);
  });
  assert.match(readFileSync(`${DIST}/404.html`, 'utf8'), /name="robots" content="noindex"/);
  const headers = readFileSync(`${DIST}/_headers`, 'utf8');
  assert.match(headers, /https:\/\/:project\.pages\.dev\/\*\s+X-Robots-Tag: noindex/);
  assert.match(headers, /https:\/\/:version\.:project\.pages\.dev\/\*\s+X-Robots-Tag: noindex/);
});
test('nothing held back reaches the live build', { skip: drafts }, () => {
  const held = allPages.filter((p) => p.holds.length);
  for (const p of held) assert.ok(!existsSync(`${DIST}${p.url}index.html`), p.url);
  each((h, u) => { for (const p of held) assert.ok(!h.includes(`"${p.url}`) && !h.includes(site.url + p.url), `${u} mentions ${p.url}`); });
  if (!site.engineer) assert.ok(!existsSync(`${DIST}/plans`), 'design drawings need the engineer');
});
test('search bots are allowed', () => {
  const r = readFileSync(`${DIST}/robots.txt`, 'utf8');
  assert.doesNotMatch(r, /^Disallow: \/\s*$/m);
  assert.match(r, /Sitemap: https:\/\/factoryshedquote\.com\/sitemap\.xml/);
});
test('brand, address and who builds are clear on every page', () => each((h, u) => {
  const t = text(h);
  assert.ok(t.includes(site.address), u);
  assert.ok(t.includes(site.about.replace(/\s+/g, ' ')), u);
  // The website name never stands in for the business: every page links the two in its header and footer.
  assert.equal(t.match(/Factory Shed Quote by Hosur Shed Works/g)?.length, 2, u);
  assert.doesNotMatch(h, /Knice Tower|575\/A5/, u);
  assert.doesNotMatch(t, /we manufacture|we are a (leading|PEB)/i, u);
  assert.doesNotMatch(t, /(our|a|selected) contractor from|in our network|our network|our contractor|JVP Builders/i, u);
}));
test('every page offers Call and WhatsApp, and no calendar booking', () => each((h, u) => {
  assert.doesNotMatch(h, /cal\.com|booking_click|15-minute/i, u);
  const bar = h.match(/<nav class="bar"[\s\S]*?<\/nav>/)![0];
  assert.ok(bar.includes(site.phoneHref) && bar.includes(site.whatsappBase), u);
  assert.ok(h.split('<main')[1].split('</main>')[0].includes(site.phoneHref) || u === '/404/', u);
}));
test('the WhatsApp message matches the page', () => {
  const msg = (u: string) => decodeURIComponent(whatsappFor(u).split('?text=')[1]);
  assert.match(msg('/warehouse-construction/'), /quote for a warehouse\./);
  assert.match(msg('/peb-shed-construction/'), /quote for a PEB shed\./);
  assert.match(msg('/factory-shed-construction-hosur/'), /in Hosur\./);
  each((h, u) => assert.ok(h.includes(whatsappFor(u).replace(/'/g, '&#39;')) || h.includes(whatsappFor(u)), u));
});
test('every service has its own page with 15 locations, each with Call and WhatsApp', () => {
  assert.equal(services.length, 69);
  for (const s of services) {
    const h = pages.get(`/services/${s.slug}/`)!;
    assert.equal(new Set(s.locations.map((l) => l.name)).size, 15, s.slug);
    for (const l of s.locations) assert.ok(h.includes(whatsappFor(`/services/${s.slug}/`, l.name)), `${s.slug} ${l.name}`);
    assert.ok(h.split(site.phoneHref).length > 16, s.slug);
  }
});
test('every service answers its own questions, and llms.txt lists every service', () => {
  const llms = readFileSync(`${DIST}/llms.txt`, 'utf8');
  const seen = new Set<string>();
  for (const s of services) {
    const t = text(pages.get(`/services/${s.slug}/`)!);
    assert.equal(s.questions.length, 4, s.slug);
    for (const [q, a] of s.questions) { assert.ok(t.includes(q), `${s.slug} ${q}`); assert.ok(!seen.has(a), `${s.slug} repeats an answer`); seen.add(a); }
    assert.ok(llms.includes(`${site.url}/services/${s.slug}/`), s.slug);
  }
});
test('town pages: local text not copied between towns', () => {
  const seen = new Map<string, string>();
  for (const p of expected.filter((x) => x.town)) {
    const h = pages.get(p.url)!;
    // The enquiry form is the same on every page by design, so it is left out of the comparison.
    const main = h.match(/<main[\s\S]*?<\/main>/)![0].split('id="enquiry"')[0];
    const paras = [...main.matchAll(/<(p|li|td|dd)[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => text(m[2]).trim()).filter((x) => x.split(' ').length > 14);
    const own = paras.filter((x) => !seen.has(x));
    if (seen.size) assert.ok(own.length / paras.length >= 0.6, `${p.url} only ${Math.round((100 * own.length) / paras.length)}% its own`);
    paras.forEach((x) => seen.set(x, p.url));
  }
});
test('no placeholders, banned words or fake proof', () => each((h, u) => {
  const t = text(h);
  assert.doesNotMatch(t, /undefined|NaN|\[object|TODO|\[[A-Z ]{4,}\]/, u);
  assert.doesNotMatch(t, /\b(leading|top-notch|world-class|one-stop|seamless|lorem)\b/i, u);
  assert.doesNotMatch(h, /FAQPage|HowTo"|AggregateRating|"Review"/, u);
  if (!projects.length) assert.doesNotMatch(t, /A finished shed like this/, u);
}));
test('sitemap lists live pages only once launched', () => {
  const live = [{ url: '/', updated: '2026-12-28' }];
  assert.match(sitemap('https://x.test', live, false), /<loc>https:\/\/x\.test\/<\/loc><lastmod>2026-12-28/);
  assert.doesNotMatch(sitemap('https://x.test', live, true), /<loc>/);
});
test('design guide has four plan images with alt text and prices', { skip: !drafts }, () => {
  const h = pages.get('/factory-shed-design-guide/')!;
  const imgs = [...h.matchAll(/<img src="(\/plans\/[^"]+)"[^>]*alt="([^"]+)"/g)];
  assert.equal(imgs.length, 4);
  for (const [, src, alt] of imgs) { assert.doesNotMatch(readFileSync(`${DIST}${src}`, 'utf8'), /NaN|undefined/); assert.ok(alt.length >= 40 && alt.length <= 180, alt); }
});
test('SIPCOT page: deadlines and open strip match the order template', { skip: !drafts }, () => {
  const h = text(pages.get('/shed-on-new-sipcot-plot/')!);
  assert.match(h, /Build and start the project 36 months Lease registration/);
  assert.match(h, /100 x 218 ft 0\.5 acre 67 x 185 ft 12,300 sq ft/);
  assert.match(h, /We are not part of SIPCOT/);
});
