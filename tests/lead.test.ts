import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanMobile, handleLead, validate, whatsappText, type Env, type KV } from '../src/lib/lead.ts';

console.error = () => {};
const good = { city: 'Hosur', work: 'New factory shed', use: 'CNC machining', size: '80 x 125 ft', crane: 'Not sure yet', start: 'Within 3 months', land: 'yes', name: 'Test Buyer', mobile: '98765 43210', note: '', consent: 'yes', website: '' };
const kv = (fail = false) => {
  const m = new Map<string, string>(); const ttl = new Map<string, number>();
  return { m, ttl, get: async (k: string) => m.get(k) ?? null, put: async (k: string, v: string, o?: { expirationTtl?: number }) => { if (fail) throw new Error('down'); m.set(k, v); ttl.set(k, o?.expirationTtl ?? 0); } } satisfies KV & Record<string, unknown>;
};
const mail = (status = 200) => { const calls: any[] = []; const f = (async (_u: any, o: any) => { calls.push(JSON.parse(o.body)); return new Response('{}', { status }); }) as typeof fetch; return { f, calls }; };
const keys = { RESEND_API_KEY: 'test', LEAD_TO: 'to@example.test', LEAD_FROM: 'from@example.test' };
const post = (body: unknown, headers: Record<string, string> = {}) => new Request('https://x.test/api/lead', { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': '192.0.2.1', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });
const leads = (k: ReturnType<typeof kv>) => [...k.m.keys()].filter((x) => x.startsWith('lead:'));

test('the WhatsApp message carries every answer', () => {
  const v = validate({ ...good, note: 'Near NH 44 & gate #2', page: '/contact/', source: 'google' });
  assert.ok('lead' in v);
  const t = whatsappText(v.lead);
  for (const s of ['Test Buyer', '+919876543210', 'Hosur', 'New factory shed', 'CNC machining', '80 x 125 ft', 'Not sure yet', 'Within 3 months', 'Land: Yes', 'Near NH 44 & gate #2', '/contact/ (google)']) assert.ok(t.includes(s), s);
  assert.equal(new URL(`https://wa.me/919444420367?text=${encodeURIComponent(t)}`).searchParams.get('text'), t);
});
test('Indian mobiles with or without +91', () => {
  for (const v of ['9876543210', '+91 98765 43210', '919876543210', '098765-43210']) assert.equal(cleanMobile(v), '+919876543210');
});
test('rejects other numbers', () => {
  for (const v of ['', '12345', '5876543210', '+44 20 7946 0958', '+1 123 456 7890', '98765432101', 'abc']) assert.equal(cleanMobile(v), null);
});
test('a good enquiry is saved for a year and emailed', async () => {
  const k = kv(), m = mail();
  const r = await handleLead(post(good), { LEADS: k, ...keys }, m.f);
  assert.equal(r.status, 200); assert.equal(leads(k).length, 1); assert.equal(k.ttl.get(leads(k)[0]), 31536000);
  assert.equal(m.calls.length, 1); assert.match(m.calls[0].text, /\+919876543210/); assert.equal(m.calls[0].subject, 'Call now: New factory shed, Hosur');
});
test('still succeeds when only one of the two works', async () => {
  assert.equal((await handleLead(post(good), { LEADS: kv(true), ...keys }, mail().f)).status, 200);
  assert.equal((await handleLead(post(good), { LEADS: kv(), ...keys }, mail(500).f)).status, 200);
});
test('fails when both are down or nothing is set up', async () => {
  assert.equal((await handleLead(post(good), { LEADS: kv(true), ...keys }, mail(500).f)).status, 502);
  assert.equal((await handleLead(post(good), {} as Env)).status, 502);
});
test('the server checks every field again', () => {
  for (const k of ['city', 'work', 'use', 'size', 'crane', 'start', 'land', 'name', 'mobile', 'consent']) assert.deepEqual(validate({ ...good, [k]: '' }), { errors: [k] });
  assert.deepEqual(validate({ ...good, work: 'Car shed' }), { errors: ['work'] });
  assert.deepEqual(validate({ ...good, note: 'x'.repeat(1001) }), { errors: ['note'] });
});
test('spam field: looks fine, keeps nothing', async () => {
  const k = kv(), m = mail();
  assert.equal((await handleLead(post({ ...good, website: 'spam' }), { LEADS: k, ...keys }, m.f)).status, 200);
  assert.equal(k.m.size, 0); assert.equal(m.calls.length, 0);
});
test('sixth enquiry in an hour is stopped, then allowed later', async () => {
  const env = { LEADS: kv(), ...keys }, t = Date.now();
  for (let i = 0; i < 5; i++) assert.equal((await handleLead(post(good), env, mail().f, t + i)).status, 200);
  assert.equal((await handleLead(post(good), env, mail().f, t + 9)).status, 429);
  assert.equal((await handleLead(post(good, { 'cf-connecting-ip': '192.0.2.2' }), env, mail().f, t + 9)).status, 200);
  assert.equal((await handleLead(post(good), env, mail().f, t + 3_700_000)).status, 200);
});
test('other sites, junk and huge bodies are refused', async () => {
  assert.equal((await handleLead(post(good, { origin: 'https://evil.test' }), {})).status, 403);
  for (const b of ['{', 'null', '7']) assert.equal((await handleLead(post(b), {})).status, 400);
  assert.equal((await handleLead(post('x'.repeat(10001)), {})).status, 413);
});
test('line breaks cannot get into the email subject', async () => {
  const m = mail(); await handleLead(post({ ...good, city: 'Hosur\r\nBcc: a@b.c' }), { LEADS: kv(), ...keys }, m.f);
  assert.doesNotMatch(m.calls[0].subject, /[\r\n]/);
});
test('works without JavaScript', async () => {
  const r = await handleLead(post(new URLSearchParams(good).toString(), { 'content-type': 'application/x-www-form-urlencoded' }), { LEADS: kv() }, mail().f);
  assert.equal(r.status, 200); assert.match(await r.text(), /We have your enquiry/);
});

test('US numbers are accepted when written with the country code', () => {
  for (const v of ['+1 415 555 0100', '1-415-555-0100', '+1 (415) 555-0100']) assert.equal(cleanMobile(v), '+14155550100');
  assert.equal(cleanMobile('6505550100'), '+916505550100'); // bare 10 digits stay Indian
});
