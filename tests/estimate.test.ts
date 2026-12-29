import test from 'node:test';
import assert from 'node:assert/strict';
import { baseRate, describe, estimate, range, rupees, type Shed } from '../src/lib/estimate.ts';
import { drawShed } from '../src/lib/draw.ts';

const shed = (o: Partial<Shed> = {}): Shed => ({ width: 80, length: 125, height: 24, crane: 'none', roof: 'plain', floor: 'plain', ...o });
const total = (s: Shed) => { const e = estimate(s); assert.equal(e.status, 'ok'); return e.status === 'ok' ? range(e.low, e.high) : ''; };

test('brief: 80 x 125 ft plain', () => assert.equal(total(shed()), '₹90 lakh to ₹1.2 crore'));
test('brief: 80 x 125 ft with 5 to 10 tonne crane', () => assert.equal(total(shed({ crane: '5-10' })), '₹1 crore to ₹1.38 crore'));
test('published sizes return published rates', () => {
  for (const [a, l, h] of [[2000, 1200, 1500], [5000, 1000, 1350], [10000, 900, 1200], [50000, 800, 1100]])
    assert.deepEqual(baseRate(a), { low: l, high: h });
});
test('sizes in between follow a straight line', () => assert.deepEqual(baseRate(7500), { low: 950, high: 1275 }));
test('a bigger shed never costs less in total', () => {
  let prev = { low: 0, high: 0 };
  for (let a = 1000; a <= 100000; a += 50) {
    const r = baseRate(a), t = { low: r.low * a, high: r.high * a };
    assert.ok(t.low >= prev.low && t.high >= prev.high, `drops at ${a}`);
    prev = t;
  }
});
test('size limits', () => {
  assert.equal(estimate(shed({ width: 30, length: 33 })).status, 'small');
  assert.equal(estimate(shed({ width: 20, length: 50 })).status, 'ok');
  assert.equal(estimate(shed({ width: 200, length: 500 })).status, 'ok');
  assert.equal(estimate(shed({ width: 200, length: 501 })).status, 'large');
});
test('bad input gives no price', () => {
  for (const v of [NaN, 0, -5, 1e9]) assert.equal(estimate(shed({ width: v })).status, 'incomplete');
});
test('height never changes the price', () => assert.equal(total(shed({ height: 12 })), total(shed({ height: 40 }))));
test('all extras add up', () => assert.equal(total(shed({ crane: '10-20', roof: 'puf', floor: 'epoxy' })), '₹1.24 crore to ₹1.8 crore'));
test('money format has no awkward edges', () => {
  assert.equal(rupees(9999999), '₹1 crore');
  assert.equal(rupees(6750000), '₹67.5 lakh');
});
test('form text', () => assert.equal(describe(shed({ crane: '5-10' })), '80 x 125 ft, 24 ft high (10,000 sq ft), 5 to 10 tonne crane'));
test('drawing never has broken numbers', () => {
  for (const width of [10, 50, 300]) for (const height of [8, 60]) for (const crane of ['none', '10-20'] as const)
    assert.doesNotMatch(drawShed(shed({ width, height, crane }), 328, 260), /NaN|Infinity/);
});
