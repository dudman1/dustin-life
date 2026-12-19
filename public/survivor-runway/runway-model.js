/*
  Survivor Runway: pure simulation core. No DOM, no network, no dependencies.
  Loaded three ways:
    - runway-worker.js (importScripts) for the live page
    - index.html as a plain <script> (main-thread fallback if Web Workers are unavailable)
    - survivor-runway.test.mjs in Node (via module.exports)
  Every number here is a hypothetical assumption for education only.
*/
(function (root) {
  'use strict';

  var ASSUMPTIONS = Object.freeze({
    paths: 10000,          // simulated paths
    horizonYears: 40,      // paths still funded at 40 years are reported as "40+"
    returnMean: 0.05,      // hypothetical average annual investment return (arithmetic, before inflation)
    returnSd: 0.10,        // hypothetical year-to-year variation (standard deviation)
    inflationMean: 0.03,   // hypothetical average annual inflation
    inflationSd: 0.015,    // hypothetical year-to-year variation (standard deviation)
    inflationMin: -0.01,   // each year's inflation draw is kept between these bounds
    inflationMax: 0.10,
    seed: 20261218         // fixed seed: same inputs always give the same picture
  });

  var LIMITS = Object.freeze({
    payout:   { min: 100000, max: 2000000, step: 25000, def: 500000 },
    expenses: { min: 1000,   max: 20000,   step: 250,   def: 4500 },
    debt:     { min: 0,      max: 1000000, step: 10000, def: 150000 },
    income:   { min: 0,      max: 15000,   step: 250,   def: 0 }
  });

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  function normalizeInput(input) {
    var src = input || {};
    var out = {};
    Object.keys(LIMITS).forEach(function (k) {
      var L = LIMITS[k];
      var v = Number(src[k]);
      if (!isFinite(v)) v = L.def;
      out[k] = clamp(v, L.min, L.max);
    });
    return out;
  }

  // Small, fast, seedable PRNG (mulberry32). Returns floats in [0, 1).
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Draws one (return, inflation) pair per simulated year.
  // Return: lognormal, parameterized so its arithmetic mean and standard deviation equal
  //   returnMean and returnSd (a lognormal gross return can never fall below -100%).
  // Inflation: normal(inflationMean, inflationSd), kept within [inflationMin, inflationMax].
  function makeSampler(seed, a) {
    var rand = mulberry32(seed);
    var g = 1 + a.returnMean;
    var s2 = Math.log(1 + (a.returnSd * a.returnSd) / (g * g));
    var s = Math.sqrt(s2);
    var m = Math.log(g) - s2 / 2;
    var spare = null;
    function gauss() {
      if (spare !== null) { var z = spare; spare = null; return z; }
      var u = 0, v = 0;
      while (u === 0) u = rand();
      v = rand();
      var r = Math.sqrt(-2 * Math.log(u));
      spare = r * Math.sin(2 * Math.PI * v);
      return r * Math.cos(2 * Math.PI * v);
    }
    return {
      next: function () {
        var ret = Math.exp(m + s * gauss()) - 1;
        var inf = clamp(a.inflationMean + a.inflationSd * gauss(), a.inflationMin, a.inflationMax);
        return [ret, inf];
      }
    };
  }

  function pick(sorted, q) {
    // nearest-rank on an ascending array
    var n = sorted.length;
    var i = Math.min(n - 1, Math.max(0, Math.floor(q * (n - 1) + 0.5)));
    return sorted[i];
  }

  /*
    Yearly model, for each path:
      start balance = payout - debt paid off (never below 0)
      year 1 draw   = 12 x max(0, monthly expenses - other monthly income), in today's dollars
      each year:    take the year's draw at the start of the year, then apply that year's return
                    to what is left; the next year's draw grows by that year's inflation
                    (expenses and other income both rise with inflation)
      runway        = the point the balance cannot cover the year's draw:
                    full years funded + the fraction of the last year the leftover covers
    Balances for the chart are reported in today's dollars (divided by each path's price level).
  */
  function simulate(input, overrides) {
    var t0 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    var a = Object.assign({}, ASSUMPTIONS, overrides || {});
    var inp = normalizeInput(input);
    var N = a.paths, H = a.horizonYears;

    var start = Math.max(0, inp.payout - inp.debt);
    var netMonthly = Math.max(0, inp.expenses - inp.income);
    var draw0 = 12 * netMonthly;

    var real = new Float64Array((H + 1) * N); // year-major: real[y * N + p]
    var runway = new Float64Array(N);
    var sampler = makeSampler(a.seed, a);

    for (var p = 0; p < N; p++) {
      var bal = start, price = 1, depleted = false, life = H;
      real[p] = start;
      for (var y = 0; y < H; y++) {
        // Always draw both numbers so every input setting sees the same random paths.
        var d = sampler.next();
        if (!depleted) {
          var w = draw0 * price;
          if (w > 0 && bal < w) {
            life = y + bal / w;
            bal = 0;
            depleted = true;
          } else {
            bal = (bal - w) * (1 + d[0]);
          }
        }
        price *= 1 + d[1];
        real[(y + 1) * N + p] = bal / price;
      }
      runway[p] = life;
    }

    var p10 = new Array(H + 1), p25 = new Array(H + 1), p50 = new Array(H + 1), p75 = new Array(H + 1);
    var col = new Float64Array(N);
    for (var yy = 0; yy <= H; yy++) {
      col.set(real.subarray(yy * N, (yy + 1) * N));
      col.sort();
      p10[yy] = pick(col, 0.10);
      p25[yy] = pick(col, 0.25);
      p50[yy] = pick(col, 0.50);
      p75[yy] = pick(col, 0.75);
    }

    var lasting20 = 0;
    for (var k = 0; k < N; k++) if (runway[k] >= 20) lasting20++;
    runway.sort();

    var t1 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    return {
      input: inp,
      assumptions: a,
      startBalance: start,
      netMonthly: netMonthly,
      firstYearDraw: draw0,
      neverDrawn: draw0 === 0,
      horizonYears: H,
      paths: N,
      p10: p10, p25: p25, p50: p50, p75: p75,
      runwayMedian: pick(runway, 0.50),
      runwayP10: pick(runway, 0.10),
      runwayP25: pick(runway, 0.25),
      runwayP75: pick(runway, 0.75),
      share20: lasting20 / N,
      elapsedMs: t1 - t0
    };
  }

  var api = {
    ASSUMPTIONS: ASSUMPTIONS,
    LIMITS: LIMITS,
    normalizeInput: normalizeInput,
    mulberry32: mulberry32,
    makeSampler: makeSampler,
    simulate: simulate
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SurvivorRunway = api;
})(typeof self !== 'undefined' ? self : (typeof globalThis !== 'undefined' ? globalThis : this));
