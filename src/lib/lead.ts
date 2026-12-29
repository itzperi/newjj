// Enquiry rules shared by the browser form and the server.
import { baseRate, num, range } from './estimate.ts';
export const WORK = ['New factory shed', 'New warehouse', 'Shed extension', 'Shed repair'];
export const START = ['Within 3 months', '3 to 6 months', '6 to 12 months', 'After 12 months'];
export const CRANE = ['No crane', 'Not sure yet', 'Up to 5 tonne', '5 to 10 tonne', '10 to 20 tonne', 'Above 20 tonne'];
export const LAND = ['yes', 'buying', 'no'];
export const CONSENT = 'Contact me about this project. A contractor from the Hosur Shed Works network would build the shed. You may share my details with that contractor, but only after telling me who it is.';

const LIMITS = { city: 80, use: 160, size: 160, name: 80, note: 1000 } as const;
const MAX_PER_HOUR = 5;
const YEAR = 365 * 24 * 3600;

/** Indian mobiles become +91..., US or Canada numbers written with 1 or +1 become +1...; anything else is null.
 * A bare 10-digit number is read as Indian, so callers from the US must include the 1. */
export function cleanMobile(v: string): string | null {
  const n = v.replace(/[\s().-]/g, '');
  const us = n.match(/^\+?1([2-9]\d{2}[2-9]\d{6})$/);
  if (us) return `+1${us[1]}`;
  const m = n.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return m ? `+91${m[1]}` : null;
}

export type Lead = { city: string; work: string; use: string; size: string; crane: string; start: string; land: string; name: string; mobile: string; note: string; source: string; page: string };

/** Floor area from "80 x 125 ft" or "10,000 sq ft". Null when unclear, or in metres or acres. */
export function areaOf(size: string): number | null {
  if (/\d\s*(sq\.?\s*)?(m|mtrs?|met(re|er)s?|acres?|cents?)\b/i.test(size)) return null;
  const n = (v: string) => Number(v.replaceAll(',', ''));
  const whole = size.match(/(\d[\d,]*(?:\.\d+)?)\s*(?:sq\.?\s*(?:ft|feet)|square\s*(?:ft|feet)|sft|sqft)/i);
  if (whole) return n(whole[1]);
  const sides = size.match(/(\d[\d,]*(?:\.\d+)?)\s*(?:ft|feet|')?\s*(?:x|×|\*|by)\s*(\d[\d,]*(?:\.\d+)?)/i);
  return sides ? n(sides[1]) * n(sides[2]) : null;
}
/** Low end of the size range we look for. */
export const TARGET_AREA = 5000;

export function validate(raw: Record<string, unknown>): { lead: Lead } | { errors: string[] } {
  const s = (k: string) => (typeof raw[k] === 'string' ? (raw[k] as string).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim() : '');
  const one = (k: string) => s(k).replace(/\s+/g, ' ');
  const tag = (k: string) => one(k).replace(/[^\w ./:-]/g, '').slice(0, 120); // Only tells us which page or advert works
  const errors: string[] = [];
  for (const k of ['city', 'use', 'size', 'name'] as const) if (!one(k) || one(k).length > LIMITS[k]) errors.push(k);
  if (!WORK.includes(s('work'))) errors.push('work');
  if (!START.includes(s('start'))) errors.push('start');
  if (!CRANE.includes(s('crane'))) errors.push('crane');
  if (!LAND.includes(s('land'))) errors.push('land');
  const mobile = cleanMobile(s('mobile'));
  if (!mobile) errors.push('mobile');
  if (s('note').length > LIMITS.note) errors.push('note');
  if (s('consent') !== 'yes') errors.push('consent');
  if (errors.length) return { errors };
  return { lead: { city: one('city'), work: s('work'), use: one('use'), size: one('size'), crane: s('crane'), start: s('start'), land: s('land'), name: one('name'), mobile: mobile!, note: s('note'), source: tag('source'), page: tag('page') } };
}

const LAND_TEXT: Record<string, string> = { yes: 'Yes', buying: 'Buying now', no: 'No' };
/** The filled form as one WhatsApp message to us. The buyer reads it and presses Send. */
export function whatsappText(l: Lead): string {
  return [
    'Hi Hosur Shed Works, I need a quote.', '',
    `Name: ${l.name}`, `Mobile: ${l.mobile}`, `Town: ${l.city}`, `Work: ${l.work}`, `Use: ${l.use}`, `Size: ${l.size}`,
    `Crane: ${l.crane}`, `Start: ${l.start}`, `Land: ${LAND_TEXT[l.land]}`,
    ...(l.note ? [`Note: ${l.note}`] : []), '',
    'You may contact me about this project. Tell me who the contractor is before you share my details.',
    `Sent from: ${l.page || '/'}${l.source ? ` (${l.source})` : ''}`,
  ].join('\n');
}

export type KV = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
};
export type Env = { LEADS?: KV; RESEND_API_KEY?: string; LEAD_TO?: string; LEAD_FROM?: string };

async function hash(text: string) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

/** True when this connection has already sent 5 enquiries in the last hour. */
async function tooMany(kv: KV | undefined, ip: string, now: number): Promise<boolean> {
  if (!kv || !ip) return false;
  try {
    const key = `rate:${await hash(ip)}`;
    const recent = (JSON.parse((await kv.get(key)) ?? '[]') as number[]).filter((t) => now - t < 3600_000);
    if (recent.length >= MAX_PER_HOUR) return true;
    await kv.put(key, JSON.stringify([...recent, now]), { expirationTtl: 3600 });
  } catch {
    // A broken counter must never block a real buyer.
  }
  return false;
}

async function save(env: Env, id: string, record: object) {
  if (!env.LEADS) throw new Error('LEADS is not set up');
  await env.LEADS.put(`lead:${id}`, JSON.stringify(record), { expirationTtl: YEAR });
}

async function email(env: Env, id: string, l: Lead, send: typeof fetch) {
  if (!env.RESEND_API_KEY || !env.LEAD_TO || !env.LEAD_FROM) throw new Error('Email is not set up');
  const area = areaOf(l.size);
  const early = l.land === 'no' || l.start === '6 to 12 months' || l.start === 'After 12 months';
  const label = early ? 'Early stage' : area !== null && area < TARGET_AREA ? 'Smaller job' : 'Call now';
  const priced = area !== null && area >= 1000 && area <= 100000 && l.work.startsWith('New');
  const guide = priced ? `${range(baseRate(area).low * area, baseRate(area).high * area)} for a plain steel shed of ${num(area)} sq ft` : 'not worked out';
  const r = await send('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: env.LEAD_FROM,
      to: [env.LEAD_TO],
      subject: `${label}: ${l.work}, ${l.city}`,
      text: `Name: ${l.name}\nMobile: ${l.mobile}\nCity: ${l.city}\nWork: ${l.work}\nUse: ${l.use}\nSize: ${l.size}\nCrane: ${l.crane}\nStart: ${l.start}\nLand: ${l.land}\nNote: ${l.note || 'none'}\n\nGuide price: ${guide}\nCame from: ${l.source || 'unknown'}\nSent from page: ${l.page || 'unknown'}\n\nThe buyer agreed: "${CONSENT}"\nTell them who the contractor is before you share these details.\nReference: ${id}`,
    }),
  });
  if (!r.ok) throw new Error(`Resend answered ${r.status}`);
}

const page = (text: string, status: number) =>
  new Response(`<!doctype html><html lang="en-IN"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Hosur Shed Works</title><body style="font:18px/1.5 sans-serif;margin:2rem;max-width:34rem"><p>${text}</p><p><a href="/">Back to Hosur Shed Works</a></p></body></html>`, {
    status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });

const PHONE = '+91 94444 20367';

export async function handleLead(request: Request, env: Env, send: typeof fetch = fetch, now = Date.now()): Promise<Response> {
  const json = (request.headers.get('content-type') ?? '').includes('application/json');
  const reply = (status: number, code: string, text: string) =>
    json ? Response.json({ ok: status === 200, code }, { status, headers: { 'cache-control': 'no-store' } }) : page(text, status);

  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403, 'origin', 'This form can only be sent from our own site.');

  let raw: Record<string, unknown>;
  try {
    const body = await request.text();
    if (body.length > 10_000) return reply(413, 'too_long', 'That message is too long.');
    raw = json ? JSON.parse(body) : Object.fromEntries(new URLSearchParams(body));
    if (!raw || typeof raw !== 'object') throw new Error('not an object');
  } catch {
    return reply(400, 'unreadable', `We could not read the form. Please call ${PHONE}.`);
  }

  // Hidden field: only bots fill it. Answer as normal and keep nothing.
  if (raw.website) return reply(200, 'sent', 'We have your enquiry.');

  const v = validate(raw);
  if ('errors' in v) {
    return json
      ? Response.json({ ok: false, code: 'invalid', fields: v.errors }, { status: 422 })
      : page(`Please go back and check these: ${v.errors.join(', ')}.`, 422);
  }
  if (await tooMany(env.LEADS, request.headers.get('cf-connecting-ip') ?? '', now)) {
    return reply(429, 'too_many', `You have sent several enquiries in the last hour. Please call ${PHONE}.`);
  }

  const at = new Date(now).toISOString();
  const id = `${at}:${crypto.randomUUID().slice(0, 8)}`;
  const [saved, sent] = await Promise.allSettled([
    save(env, id, { ...v.lead, at, consent: CONSENT }),
    email(env, id, v.lead, send),
  ]);
  // Log what broke, never who wrote in.
  if (saved.status === 'rejected') console.error('lead not saved', id, String(saved.reason));
  if (sent.status === 'rejected') console.error('lead not emailed', id, String(sent.reason));
  if (saved.status === 'rejected' && sent.status === 'rejected') {
    return reply(502, 'failed', `Your enquiry did not go through. Please call ${PHONE}.`);
  }
  return reply(200, 'sent', 'We have your enquiry. We will contact you on the number you gave.');
}
