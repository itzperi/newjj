import rates from '../data/rates.json' with { type: 'json' };

export type Crane = keyof typeof rates.extras.crane;
export type Roof = keyof typeof rates.extras.roof;
export type Floor = keyof typeof rates.extras.floor;
export type Shed = { width: number; length: number; height: number; crane: Crane; roof: Roof; floor: Floor };

export type Estimate =
  | { status: 'ok'; area: number; rateLow: number; rateHigh: number; low: number; high: number; note: string }
  | { status: 'incomplete' | 'small' | 'large'; area: number; note: string };

export const limits = {
  width: [10, 300],
  length: [10, 2000],
  height: [8, 60],
} as const;

/** Straight-line rate between published sizes, held flat outside them. */
export function baseRate(area: number): { low: number; high: number } {
  const p = rates.base.points;
  if (area <= p[0].area) return { low: p[0].low, high: p[0].high };
  for (let i = 1; i < p.length; i++) {
    if (area <= p[i].area) {
      const a = p[i - 1];
      const b = p[i];
      const t = (area - a.area) / (b.area - a.area);
      return { low: a.low + t * (b.low - a.low), high: a.high + t * (b.high - a.high) };
    }
  }
  const last = p[p.length - 1];
  return { low: last.low, high: last.high };
}

/** Largest plain shed a budget covers at the published low or high rate, to the nearest 100 sq ft. */
export function areaFor(budget: number, end: 'low' | 'high'): number {
  let a: number = rates.limits.minArea, b: number = rates.limits.maxArea;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (baseRate(m)[end] * m < budget) a = m; else b = m; }
  return Math.round(a / 100) * 100;
}

export function estimate(s: Shed): Estimate {
  for (const key of ['width', 'length', 'height'] as const) {
    const [min, max] = limits[key];
    const v = s[key];
    if (!Number.isFinite(v) || v < min || v > max) {
      return { status: 'incomplete', area: 0, note: `Enter a ${key} between ${min} and ${max.toLocaleString('en-IN')} ft.` };
    }
  }
  const area = s.width * s.length;
  if (area < rates.limits.minArea) {
    return { status: 'small', area, note: 'This is under 1,000 sq ft, so a local fabricator will suit you better.' };
  }
  if (area > rates.limits.maxArea) {
    return { status: 'large', area, note: 'Over 1,00,000 sq ft, a rate per sq ft is not a safe guide. Call us with your size and we will talk it through.' };
  }
  const base = baseRate(area);
  const x = [rates.extras.crane[s.crane], rates.extras.roof[s.roof], rates.extras.floor[s.floor]];
  const rateLow = x.reduce((n, e) => n + e.low, base.low);
  const rateHigh = x.reduce((n, e) => n + e.high, base.high);
  const first = rates.base.points[0].area;
  const last = rates.base.points[rates.base.points.length - 1].area;
  const note =
    area < first ? 'Published rates start at 2,000 sq ft. A smaller shed may cost more per sq ft than this.'
    : area > last ? 'Published rates stop at 50,000 sq ft, so this uses the 50,000 sq ft rate.'
    : '';
  return { status: 'ok', area, rateLow, rateHigh, low: rateLow * area, high: rateHigh * area, note };
}

const trim = (n: number, d: number) => String(Number(n.toFixed(d)));

/** 9000000 -> "₹90 lakh", 13800000 -> "₹1.38 crore" */
export function rupees(n: number): string {
  const lakh = Number((n / 1e5).toFixed(1));
  return lakh >= 100 ? `₹${trim(n / 1e7, 2)} crore` : `₹${trim(lakh, 1)} lakh`;
}

export const num = (n: number) => Math.round(n).toLocaleString('en-IN');
export const range = (low: number, high: number) => `${rupees(low)} to ${rupees(high)}`;

export function describe(s: Shed): string {
  const parts = [`${s.width} x ${s.length} ft, ${s.height} ft high (${num(s.width * s.length)} sq ft)`];
  if (s.crane !== 'none') parts.push(rates.extras.crane[s.crane].label);
  if (s.roof !== 'plain') parts.push(rates.extras.roof[s.roof].label);
  if (s.floor !== 'plain') parts.push(rates.extras.floor[s.floor].label);
  return parts.join(', ');
}

export const defaultShed: Shed = { width: 50, length: 100, height: 20, crane: 'none', roof: 'plain', floor: 'plain' };
