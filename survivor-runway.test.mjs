// Unit tests for the Survivor Runway simulation core (public/survivor-runway/runway-model.js).
// Run: node --test survivor-runway.test.mjs
// Pure math only: no network, no DOM, no lead pipeline.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const SR = require('./public/survivor-runway/runway-model.js');

const BASE = { payout: 500000, expenses: 4500, debt: 150000, income: 0 };
const FLAT = { returnSd: 0, inflationSd: 0, paths: 50 };

test('same inputs give identical results (fixed seed)', () => {
  const a = SR.simulate(BASE);
  const b = SR.simulate(BASE);
  assert.deepEqual(a.p50, b.p50);
  assert.equal(a.runwayMedian, b.runwayMedian);
  assert.equal(a.share20, b.share20);
});

test('no variation, 0% return, 0% inflation: runway = start / yearly draw', () => {
  const r = SR.simulate({ payout: 400000, debt: 100000, expenses: 5000, income: 0 },
    { ...FLAT, returnMean: 0, inflationMean: 0 });
  assert.equal(r.startBalance, 300000);
  assert.equal(r.firstYearDraw, 60000);
  assert.ok(Math.abs(r.runwayMedian - 5) < 1e-9, String(r.runwayMedian));
});

test('no variation, return = inflation (3%): runway still = start / yearly draw', () => {
  const r = SR.simulate({ payout: 400000, debt: 100000, expenses: 5000, income: 0 },
    { ...FLAT, returnMean: 0.03, inflationMean: 0.03 });
  assert.ok(Math.abs(r.runwayMedian - 5) < 1e-9, String(r.runwayMedian));
  // today's-dollar balance after 2 years = 300k - 2 x 60k
  assert.ok(Math.abs(r.p50[2] - 180000) < 1e-6, String(r.p50[2]));
});

test('debt at or above the payout leaves nothing to draw from', () => {
  const r = SR.simulate({ payout: 200000, debt: 300000, expenses: 4000, income: 0 });
  assert.equal(r.startBalance, 0);
  assert.equal(r.runwayMedian, 0);
  assert.equal(r.share20, 0);
});

test('other income covering expenses means the balance is never drawn', () => {
  const r = SR.simulate({ payout: 300000, debt: 0, expenses: 4000, income: 4000 });
  assert.equal(r.neverDrawn, true);
  assert.equal(r.runwayMedian, r.horizonYears);
  assert.equal(r.share20, 1);
});

test('more payout never shortens the median runway; more expenses never lengthen it', () => {
  let prev = -1;
  for (const payout of [200000, 400000, 600000, 800000, 1000000]) {
    const m = SR.simulate({ ...BASE, payout }).runwayMedian;
    assert.ok(m >= prev, `payout ${payout}: ${m} < ${prev}`);
    prev = m;
  }
  prev = Infinity;
  for (const expenses of [2000, 4000, 6000, 8000]) {
    const m = SR.simulate({ ...BASE, expenses }).runwayMedian;
    assert.ok(m <= prev, `expenses ${expenses}: ${m} > ${prev}`);
    prev = m;
  }
});

test('fan bands are ordered and start at the post-debt balance', () => {
  const r = SR.simulate(BASE);
  assert.equal(r.p50.length, r.horizonYears + 1);
  for (let y = 0; y <= r.horizonYears; y++) {
    assert.ok(r.p10[y] <= r.p25[y] && r.p25[y] <= r.p50[y] && r.p50[y] <= r.p75[y], `year ${y}`);
  }
  assert.equal(r.p50[0], 350000);
  assert.ok(r.runwayP10 <= r.runwayP25 && r.runwayP25 <= r.runwayMedian && r.runwayMedian <= r.runwayP75);
  assert.ok(r.share20 >= 0 && r.share20 <= 1);
});

test('sampler matches the assumptions shown on screen (200,000 draws)', () => {
  const A = SR.ASSUMPTIONS;
  const s = SR.makeSampler(12345, A);
  const n = 200000;
  let sr = 0, sr2 = 0, si = 0, si2 = 0, imin = Infinity, imax = -Infinity;
  for (let i = 0; i < n; i++) {
    const [r, inf] = s.next();
    sr += r; sr2 += r * r; si += inf; si2 += inf * inf;
    if (inf < imin) imin = inf;
    if (inf > imax) imax = inf;
  }
  const rMean = sr / n, rSd = Math.sqrt(sr2 / n - rMean * rMean);
  const iMean = si / n, iSd = Math.sqrt(si2 / n - iMean * iMean);
  console.log(`  return mean ${(rMean * 100).toFixed(2)}% sd ${(rSd * 100).toFixed(2)}% | ` +
    `inflation mean ${(iMean * 100).toFixed(2)}% sd ${(iSd * 100).toFixed(2)}% range ${(imin * 100).toFixed(2)}%..${(imax * 100).toFixed(2)}%`);
  assert.ok(Math.abs(rMean - A.returnMean) < 0.002, `return mean ${rMean}`);
  assert.ok(Math.abs(rSd - A.returnSd) < 0.003, `return sd ${rSd}`);
  assert.ok(Math.abs(iMean - A.inflationMean) < 0.001, `inflation mean ${iMean}`);
  assert.ok(Math.abs(iSd - A.inflationSd) < 0.001, `inflation sd ${iSd}`);
  assert.ok(imin >= A.inflationMin && imax <= A.inflationMax);
});

test('inputs outside the slider ranges are clamped', () => {
  const n = SR.normalizeInput({ payout: 5, expenses: 1e9, debt: -10, income: 'x' });
  assert.deepEqual(n, { payout: 100000, expenses: 20000, debt: 0, income: 0 });
});

test('10,000 paths x 40 years runs fast enough for live sliders', () => {
  const r = SR.simulate(BASE);
  console.log(`  ${r.paths} paths x ${r.horizonYears} years in ${r.elapsedMs.toFixed(1)} ms; ` +
    `median runway ${r.runwayMedian.toFixed(2)} yrs, 10th pct ${r.runwayP10.toFixed(2)} yrs, 20+ yrs ${(r.share20 * 100).toFixed(1)}%`);
  assert.equal(r.paths, 10000);
  assert.ok(r.elapsedMs < 1000);
});
