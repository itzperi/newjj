import { draft, site } from '../config/site';
import { livePages } from '../config/pages';
import { sitemap } from '../lib/sitemap';
export const GET = () => new Response(sitemap(site.url, livePages, draft), { headers: { 'content-type': 'application/xml' } });
