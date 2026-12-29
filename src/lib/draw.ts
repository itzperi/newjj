import { num, type Shed } from './estimate.ts';

const INK = '#16242F', DEEP = '#103A62', BLUE = '#1B578F', YELLOW = '#F6BA0B', STEEL = '#5F7482';
const f = (n: number) => n.toFixed(1);

/** Cross-section, to scale, in real pixels so labels stay readable on phones. */
export function drawShed(s: Shed, W: number, H: number): string {
  const small = W < 480;
  const m = { l: small ? 52 : 84, r: small ? 14 : 40, t: 18, b: 62 };
  const rise = s.width / 20; // 1 in 10 slope to a centre ridge
  const k = Math.min((W - m.l - m.r) / (s.width * 1.04), (H - m.t - m.b) / (s.height + rise + 1));
  const w = s.width * k, h = s.height * k, r = rise * k;
  const x0 = m.l + (W - m.l - m.r - w) / 2, x1 = x0 + w, xc = x0 + w / 2;
  const g = H - m.b, e = g - h, top = e - r;
  const out: string[] = [];
  const poly = (pts: number[][], fill: string) => out.push(`<polygon points="${pts.map((p) => p.map(f).join()).join(' ')}" fill="${fill}"/>`);
  const line = (a: number, b: number, c: number, d: number, col = INK, sw = 1, extra = '') =>
    out.push(`<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}" stroke="${col}" stroke-width="${sw}" ${extra}/>`);
  const text = (x: number, y: number, t: string, a = 'middle', extra = '') =>
    out.push(`<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" ${extra}>${t}</text>`);

  // Ground hatch and floor
  line(x0 - 14, g, x1 + 14, g, INK, 1.5);
  for (let x = x0 - 10; x < x1 + 14; x += 12) line(x, g + 1, x - 7, g + 8, '#8FA1AD');
  if (s.floor === 'vdf') out.push(`<rect x="${f(x0)}" y="${f(g - 4)}" width="${f(w)}" height="4" fill="${STEEL}"/>`);
  if (s.floor === 'epoxy') out.push(`<rect x="${f(x0)}" y="${f(g - 4)}" width="${f(w)}" height="4" fill="${BLUE}"/>`);

  // Steel frame: tapered columns and rafters
  const base = Math.max(3, 0.9 * k), knee = Math.max(6, (s.width / 32) * k), ridge = Math.max(4, (s.width / 55) * k);
  const slab = s.floor === 'plain' ? 0 : 4;
  poly([[x0, g - slab], [x0 + base, g - slab], [x0 + knee, e + knee], [x0, e]], DEEP);
  poly([[x1, g - slab], [x1 - base, g - slab], [x1 - knee, e + knee], [x1, e]], DEEP);
  poly([[x0, e], [xc, top], [xc, top + ridge], [x0 + knee, e + knee]], DEEP);
  poly([[x1, e], [xc, top], [xc, top + ridge], [x1 - knee, e + knee]], DEEP);

  // Roof: blue sheet, thicker as insulation is added
  const roof = (off: number, sw: number, col: string, extra = '') =>
    out.push(`<polyline points="${f(x0 - 7)},${f(e - off + 0.7)} ${f(xc)},${f(top - off)} ${f(x1 + 7)},${f(e - off + 0.7)}" fill="none" stroke="${col}" stroke-width="${sw}" ${extra}/>`);
  if (s.roof === 'wool') { roof(4, 5, '#D9C98F'); roof(4, 5, INK, 'stroke-dasharray="1 4"'); roof(8.5, 4, BLUE); }
  else if (s.roof === 'puf') { roof(6, 12, BLUE); roof(6, 6, '#F3EFD9'); }
  else roof(2.5, 5, BLUE);

  // Overhead crane, drawn under the knee
  if (s.crane !== 'none') {
    const heavy = s.crane === '10-20';
    const y = e + knee + Math.max(8, h * 0.09), d = heavy ? 11 : 8;
    const a = x0 + knee, b = x1 - knee, tx = x0 + w * 0.64;
    poly([[x0 + base, y + d], [a + 6, y + d], [a + 6, y + d + 4], [x0 + base, y + d + 12]], DEEP);
    poly([[x1 - base, y + d], [b - 6, y + d], [b - 6, y + d + 4], [x1 - base, y + d + 12]], DEEP);
    out.push(`<rect x="${f(a)}" y="${f(y)}" width="${f(b - a)}" height="${d}" fill="${YELLOW}" stroke="${INK}"/>`);
    out.push(`<rect x="${f(tx - 9)}" y="${f(y - 5)}" width="18" height="${d + 8}" fill="${YELLOW}" stroke="${INK}"/>`);
    const hook = Math.min(g - 12, y + d + Math.max(12, h * 0.2));
    line(tx, y + d + 3, tx, hook, INK, 1.5);
    out.push(`<path d="M${f(tx)} ${f(hook)}v3a3.5 3.5 0 1 1-3.5 3.5" fill="none" stroke="${INK}" stroke-width="1.8"/>`);
  }

  // Person, 5.6 ft, for scale
  const ph = 5.6 * k, px = x0 + w * 0.3, fy = g - slab, hr = ph * 0.075;
  out.push(`<g fill="${INK}"><circle cx="${f(px)}" cy="${f(fy - ph + hr)}" r="${f(hr)}"/><path d="M${f(px - ph * 0.11)} ${f(fy - ph * 0.83)}h${f(ph * 0.22)}l${f(ph * 0.03)} ${f(ph * 0.36)}h${f(-ph * 0.07)}l${f(-ph * 0.01)} ${f(ph * 0.47)}h${f(-ph * 0.055)}l${f(-ph * 0.01)} ${f(-ph * 0.42)}l${f(-ph * 0.01)} ${f(ph * 0.42)}h${f(-ph * 0.055)}l${f(-ph * 0.01)} ${f(-ph * 0.47)}h${f(-ph * 0.07)}z"/></g>`);

  // Dimension lines
  const dy = g + 28, dx = x0 - (small ? 20 : 30);
  const tick = (x: number, y: number) => line(x - 4, y + 4, x + 4, y - 4, INK, 1.6);
  line(x0, g + 12, x0, dy + 6, STEEL); line(x1, g + 12, x1, dy + 6, STEEL);
  line(x0, dy, x1, dy, STEEL); tick(x0, dy); tick(x1, dy);
  text(xc, dy + 21, `${num(s.width)} ft wide`);
  line(x0 - 11, e, dx - 6, e, STEEL); line(x0 - 16, g, dx - 6, g, STEEL);
  line(dx, e, dx, g, STEEL); tick(dx, e); tick(dx, g);
  const my = (e + g) / 2;
  text(dx - 8, my, `${num(s.height)} ft`, 'middle', `transform="rotate(-90 ${f(dx - 8)} ${f(my)})"`);
  return out.join('');
}
