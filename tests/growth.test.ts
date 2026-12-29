import test from 'node:test';
import assert from 'node:assert/strict';
import { areaFor, baseRate } from '../src/lib/estimate.ts';
import { areaOf, handleLead, validate, type KV } from '../src/lib/lead.ts';
import { layouts } from '../src/data/layouts.ts';

const good = { city: 'Hosur', work: 'New factory shed', use: 'CNC machining', size: '80 x 125 ft', crane: 'Not sure yet', start: 'Within 3 months', land: 'yes', name: 'Test Buyer', mobile: '9876543210', note: '', consent: 'yes' };
const send = async (over: object) => {
  let mail: any; const kv = new Map<string, string>();
  const LEADS: KV = { get: async (k) => kv.get(k) ?? null, put: async (k, v) => void kv.set(k, v) };
  const r = await handleLead(new Request('https://x.test/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...good, ...over }) }),
    { LEADS, RESEND_API_KEY: 'k', LEAD_TO: 'a@x.test', LEAD_FROM: 'b@x.test' }, (async (_: any, o: any) => { mail = JSON.parse(o.body); return new Response('{}'); }) as typeof fetch);
  assert.equal(r.status, 200);
  return { mail, saved: JSON.parse([...kv].find(([k]) => k.startsWith('lead:'))![1]) };
};

test('budget to size agrees with the rates', () => {
  for (const end of ['low', 'high'] as const) for (const n of [5e6, 6e6, 1e7]) { const a = areaFor(n, end); assert.ok(Math.abs(baseRate(a)[end] * a - n) < 80 * baseRate(a)[end], `${end} ${n} ${a}`); }
  assert.equal(areaFor(5e6, 'low'), 5000);
});
test('reads a floor area from what buyers type', () => {
  const ok: [string, number][] = [['80 x 125 ft', 10000], ['80x125', 10000], ["60' x 120'", 7200], ['50 by 100 feet', 5000], ['10,000 sq ft', 10000], ['5000 sqft', 5000], ['80 x 125 ft, 20 ft high (10,000 sq ft), 5 to 10 tonne crane', 10000]];
  for (const [t, a] of ok) assert.equal(areaOf(t), a, t);
  for (const t of ['big', '30 x 40 m', '1000 sq m', '2 acres', 'not sure yet']) assert.equal(areaOf(t), null, t);
});
test('bigger ready jobs are marked call now, small ones are not', async () => {
  assert.match((await send({})).mail.subject, /^Call now: /);
  assert.match((await send({ size: '30 x 50 ft' })).mail.subject, /^Smaller job: /);
  assert.match((await send({ size: 'not sure' })).mail.subject, /^Call now: /);
  assert.match((await send({ land: 'no' })).mail.subject, /^Early stage: /);
});
test('email shows guide price, source and page', async () => {
  const { mail, saved } = await send({ source: 'google/cpc/hosur', page: '/factory-shed-construction-hosur/' });
  assert.match(mail.text, /Guide price: ₹90 lakh to ₹1\.2 crore for a plain steel shed of 10,000 sq ft/);
  assert.match(mail.text, /Came from: google\/cpc\/hosur\nSent from page: \/factory-shed-construction-hosur\//);
  assert.equal(saved.source, 'google/cpc/hosur');
});
test('source can never carry markup or break an enquiry', () => {
  const v = validate({ ...good, source: '<script>\n'.repeat(60), page: 7 });
  assert.ok('lead' in v); assert.doesNotMatch(v.lead.source, /[<>\n]/); assert.ok(v.lead.source.length <= 120); assert.equal(v.lead.page, '');
});
test('layout rooms fill each shed exactly, with no overlap', () => {
  for (const { id, plan: p, shed } of layouts) {
    assert.deepEqual([p.width, p.length], [shed.width, shed.length], id);
    assert.equal(p.zones.reduce((n, z) => n + z.l * z.w, 0), p.width * p.length, id);
    for (const z of p.zones) assert.ok(z.x + z.l <= p.length && z.y + z.w <= p.width, id);
    p.zones.forEach((a, i) => p.zones.slice(i + 1).forEach((b) => assert.ok(a.x + a.l <= b.x || b.x + b.l <= a.x || a.y + a.w <= b.y || b.y + b.w <= a.y, id)));
    assert.equal(p.length % p.bay, 0, id);
  }
});
