import services from '../data/services.json' with { type: 'json' };
import { contractors, offered, previewing, site } from './site.ts';

// The only list of pages. Menus, links and the sitemap read from it.
// A page with anything in `holds` is not built for the live site at all.
export type Page = { url: string; name: string; updated: string; holds: string[]; guide?: string; town?: string; kind: 'home' | 'service' | 'guide' | 'town' | 'info' | 'offer' };
type Row = Omit<Page, 'updated' | 'holds'> & { updated?: string; needs?: ('engineer' | 'roofing' | 'remote')[] };

const rows: Row[] = [
  { url: '/', name: 'Home', kind: 'home' },
  { url: '/factory-shed-cost-tamil-nadu/', name: 'Shed cost', kind: 'service', guide: 'What a shed costs per sq ft, and what pushes the price up', updated: '2026-12-30' },
  { url: '/shed-cost-calculator/', name: 'Cost calculator', kind: 'guide', guide: 'Price your own shed by size, crane, roof and floor' },
  { url: '/peb-shed-construction/', name: 'PEB sheds', kind: 'service', guide: 'What a PEB shed includes, how it is built and how to compare suppliers' },
  { url: '/warehouse-construction/', name: 'Warehouses', kind: 'service', guide: 'Cost, clear height, docks, floor load and truck space' },
  { url: '/textile-garment-factory-shed/', name: 'Textile and garment sheds', kind: 'service', guide: 'Light, heat, humidity, layout and room to grow' },
  { url: '/factory-shed-with-crane/', name: 'Sheds with a crane', kind: 'service', needs: ['engineer'], guide: 'Capacity, span, hook height, columns and footings' },
  { url: '/factory-shed-extension/', name: 'Shed extension', kind: 'service', needs: ['engineer'], guide: 'Adding bays while the factory keeps running' },
  { url: '/foundry-workshop-shed/', name: 'Foundry and workshop sheds', kind: 'service', needs: ['engineer'], guide: 'Heat, dust, ventilation and crane loads' },
  { url: '/industrial-roofing/', name: 'Industrial roofing', kind: 'service', needs: ['engineer', 'roofing'], guide: 'New roofs, replacement and insulated panels' },
  { url: '/shed-quote-checklist/', name: 'Choosing a contractor', kind: 'guide', guide: 'How to compare shed contractors and their quotes line by line' },
  { url: '/shed-on-new-sipcot-plot/', name: 'New SIPCOT plot', kind: 'guide', needs: ['engineer'], guide: 'From plot allotment to a finished shed' },
  { url: '/factory-shed-design-guide/', name: 'Shed design', kind: 'guide', needs: ['engineer'], guide: 'Span, height, bays and four layouts drawn to scale' },
  { url: '/factory-shed-approvals-tamil-nadu/', name: 'Approvals', kind: 'guide', needs: ['engineer'], guide: 'Which approvals a Tamil Nadu factory needs, in order' },
  { url: '/peb-vs-rcc-vs-conventional-shed/', name: 'PEB, RCC or conventional', kind: 'guide', needs: ['engineer'], guide: 'Compared by span, speed, cost and use' },
  { url: '/build-warehouse-from-abroad/', name: 'Building from abroad', kind: 'guide', needs: ['remote'], guide: 'For NRIs: what to check and agree before building on your land' },
  { url: '/factory-shed-construction-hosur/', name: 'Hosur', kind: 'town', town: 'hosur' },
  { url: '/factory-shed-construction-krishnagiri/', name: 'Krishnagiri', kind: 'town', town: 'krishnagiri' },
  { url: '/factory-shed-construction-shoolagiri/', name: 'Shoolagiri', kind: 'town', town: 'shoolagiri' },
  { url: '/factory-shed-construction-ranipet/', name: 'Ranipet', kind: 'town', town: 'ranipet' },
  { url: '/factory-shed-construction-perundurai/', name: 'Perundurai and Erode', kind: 'town', town: 'perundurai' },
  { url: '/factory-shed-construction-coimbatore/', name: 'Coimbatore', kind: 'town', town: 'coimbatore' },
  { url: '/factory-shed-construction-sriperumbudur/', name: 'Sriperumbudur', kind: 'town', town: 'sriperumbudur' },
  { url: '/services/', name: 'All services', kind: 'info', updated: '2027-01-02' },
  ...services.map((s): Row => ({ url: `/services/${s.slug}/`, name: s.label, kind: 'offer', updated: '2027-01-02' })),
  { url: '/how-it-works/', name: 'How it works', kind: 'info' },
  { url: '/about/', name: 'About us', kind: 'info', updated: '2026-12-30' },
  { url: '/contact/', name: 'Contact', kind: 'info' },
  { url: '/privacy/', name: 'Privacy', kind: 'info' },
  { url: '/terms/', name: 'Terms', kind: 'info' },
];

const holdsFor = (r: Row) => [
  ...(r.needs?.includes('engineer') && !site.engineer ? ['a licensed engineer to check it'] : []),
  ...(r.needs?.includes('roofing') && !offered('roofing') ? ['a contractor who offers roofing'] : []),
  ...(r.needs?.includes('remote') && !site.remoteProjects ? ['your confirmation of how projects for owners abroad will run'] : []),
  ...(r.town && !contractors[r.town] ? [`a confirmed contractor for ${r.name}`] : []),
];
export const allPages: Page[] = rows.map(({ needs: _, ...r }, i) => ({ ...r, updated: r.updated ?? '2026-12-29', holds: holdsFor(rows[i]) }));
/** Pages in this build: ready pages for the live site, every page in the drafts build. */
export const pages = allPages.filter((p) => previewing || p.holds.length === 0);
export const livePages = allPages.filter((p) => p.holds.length === 0);
export const has = (url: string) => pages.some((p) => p.url === url);

const DETAILS = 'Size:\nUse:\nTown:\nStart date:';
const SHED = 'Size:\nUse:\nTown:\nLand (own / buying / not yet):\nCrane needed:\nStart date:';
/** [what they want, details to fill in] */
const ASKS: Record<string, [string, string]> = {
  '/factory-shed-cost-tamil-nadu/': ['a factory shed price', SHED],
  '/shed-cost-calculator/': ['a factory shed price', SHED],
  '/peb-shed-construction/': ['a PEB shed', SHED],
  '/warehouse-construction/': ['a warehouse', 'Size:\nGoods stored:\nTown:\nClear height:\nDock doors:\nStart date:'],
  '/textile-garment-factory-shed/': ['a textile or garment factory shed', 'Size:\nProcess (weaving / dyeing / stitching):\nTown:\nStart date:'],
  '/factory-shed-with-crane/': ['a factory shed with a crane', 'Size:\nCrane capacity:\nHook height:\nTown:\nStart date:'],
  '/factory-shed-extension/': ['a factory shed extension', 'Present shed size:\nExtra area needed:\nTown:\nStart date:'],
  '/foundry-workshop-shed/': ['a foundry or workshop shed', SHED],
  '/industrial-roofing/': ['industrial roofing work', 'Roof area:\nNew roof or repair:\nTown:\nStart date:'],
  '/shed-on-new-sipcot-plot/': ['a shed on a new SIPCOT plot', SHED],
  '/build-warehouse-from-abroad/': ['a warehouse, and I live abroad', DETAILS],
};
const link = (message: string) => `${site.whatsappBase}?text=${encodeURIComponent(`Hi ${site.name}, ${message}`)}`;
/** The wa.me link for a page, with a message that matches its service or town. "at" names one of a service's locations. */
export function whatsappFor(path: string, at?: string): string {
  const s = services.find((x) => path === `/services/${x.slug}/`);
  if (s) return link(`I need ${s.thing}${at ? ` in ${at}` : ''}.\n${at ? '' : 'Town:\n'}Details (${s.inputs}):\nStart date:`);
  const town = allPages.find((p) => p.url === path && p.town)?.name;
  const [want, details] = ASKS[path] ?? [town ? `a factory shed in ${town}` : 'a factory or warehouse shed', town ? SHED.replace('Town:\n', '') : SHED];
  return link(`I need a quote for ${want}.\n${details}`);
}
