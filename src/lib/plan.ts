// Floor plans for the design page. Every size is in feet: x runs along the length, y across the width.
export type Zone = { x: number; y: number; l: number; w: number; label: string; kind?: 'main' | 'office' | 'store' };
export type Plan = { width: number; length: number; bay: number; zones: Zone[]; crane?: boolean };

const INK = '#16242F', DEEP = '#103A62', YELLOW = '#F6BA0B';
const FILL = { main: '#FFFFFF', office: '#D3E0EC', store: '#E1E8EC' };
const f = (n: number) => n.toFixed(1);
export const PLAN_W = 340;
const M = { x: 20, t: 14, b: 40 };

export const planHeight = (p: Plan) => Math.round(((PLAN_W - 2 * M.x) / p.length) * p.width + M.t + M.b);

export function drawPlan(p: Plan): string {
  const k = (PLAN_W - 2 * M.x) / p.length, X = (n: number) => M.x + n * k, Y = (n: number) => M.t + n * k;
  const out: string[] = [];
  for (const z of p.zones) {
    out.push(`<rect x="${f(X(z.x))}" y="${f(Y(z.y))}" width="${f(z.l * k)}" height="${f(z.w * k)}" fill="${FILL[z.kind ?? 'main']}" stroke="${INK}" stroke-width=".8"/>`);
    const lines = z.label.split('|'), cx = X(z.x + z.l / 2), cy = Y(z.y + z.w / 2) - (lines.length - 1) * 7.5 + 4.5;
    lines.forEach((t, i) => out.push(`<text x="${f(cx)}" y="${f(cy + i * 15)}" text-anchor="middle">${t}</text>`));
  }
  if (p.crane) for (const y of [4, p.width - 4]) out.push(`<line x1="${f(X(0))}" y1="${f(Y(y))}" x2="${f(X(p.length))}" y2="${f(Y(y))}" stroke="${YELLOW}" stroke-width="4"/>`);
  out.push(`<rect x="${f(X(0))}" y="${f(Y(0))}" width="${f(p.length * k)}" height="${f(p.width * k)}" fill="none" stroke="${DEEP}" stroke-width="3"/>`);
  // Columns on both long walls, one per bay
  for (let x = 0; x <= p.length + 0.01; x += p.bay) for (const y of [0, p.width]) out.push(`<rect x="${f(X(x) - 3)}" y="${f(Y(y) - 3)}" width="6" height="6" fill="${DEEP}"/>`);
  // Doors in the two end walls: goods in on the left, out on the right
  const d0 = Y(p.width * 0.2), d1 = Y(p.width * 0.2 + 14), mid = (d0 + d1) / 2;
  // Arrows sit mostly outside the wall, so they never cross a room label
  for (const x of [X(0), X(p.length)]) {
    out.push(`<line x1="${f(x)}" y1="${f(d0)}" x2="${f(x)}" y2="${f(d1)}" stroke="#fff" stroke-width="5"/>`);
    out.push(`<path d="M${f(x === X(0) ? x - 16 : x - 3)} ${f(mid)}h19m-6-5l6 5l-6 5" fill="none" stroke="${INK}" stroke-width="1.8"/>`);
  }
  const y = Y(p.width) + 17;
  out.push(`<line x1="${f(X(0))}" y1="${f(y)}" x2="${f(X(p.length))}" y2="${f(y)}" stroke="${INK}" stroke-width=".8"/>`);
  out.push(`<text x="${PLAN_W / 2}" y="${f(y + 17)}" text-anchor="middle">${p.length} ft long, ${p.width} ft wide</text>`);
  return out.join('');
}
