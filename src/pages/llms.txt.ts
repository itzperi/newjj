import type { APIRoute } from 'astro';
import { livePages } from '../config/pages';
import { site } from '../config/site';
import services from '../data/services.json';

// A plain map of the site for AI tools that choose to read it. Google Search ignores this file.
export const GET: APIRoute = () => {
  const link = (url: string, name: string, note = '') => `- [${name}](${site.url}${url})${note ? `: ${note}` : ''}`;
  const groups = [...new Set(services.map((s) => s.group))];
  return new Response([
    `# ${site.brand} by ${site.name}`, '', `> ${site.about}`, '',
    `Phone and WhatsApp: ${site.phoneDisplay}. Office: ${site.address}.`, '',
    '## Factory sheds and warehouses', '',
    ...livePages.filter((p) => p.kind === 'service' || p.kind === 'town' || p.kind === 'guide').map((p) => link(p.url, p.name, p.guide)),
    ...groups.flatMap((g) => ['', `## ${g}`, '', ...services.filter((s) => s.group === g).map((s) => link(`/services/${s.slug}/`, s.label, s.questions[0][1]))]),
    '',
  ].join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
