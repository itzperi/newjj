// Remembers which advert or site brought this visit, so each enquiry shows what works.
// Kept in this tab only, sent only with the form, and never holds personal details.
const KEY = 'fsq-source';
const clean = (v: string | null) => (v ?? '').replace(/[^\w .:-]/g, '').slice(0, 40);

export function firstTouch(): string {
  try {
    const kept = sessionStorage.getItem(KEY);
    if (kept) return kept;
    const q = new URLSearchParams(location.search);
    const utm = ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => clean(q.get(k))).filter(Boolean).join('/');
    const from = document.referrer ? new URL(document.referrer).hostname : '';
    const source = utm || (q.has('gclid') ? 'google/ads' : from && from !== location.hostname ? from : 'direct');
    sessionStorage.setItem(KEY, source);
    return source;
  } catch {
    return '';
  }
}
