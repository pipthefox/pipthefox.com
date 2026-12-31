// Siteswap arithmetic, kept apart from the drawing so it can be tested in node.
(function (root) {
  const parse = s => [...s.toLowerCase()].filter(c => /[0-9a-f]/.test(c)).map(c => parseInt(c, 36));
  const show = a => a.map(v => v.toString(36)).join('');
  const sum = a => a.reduce((x, y) => x + y, 0);

  // Valid when no two throws come down on the same beat of the repeating pattern.
  function valid(a) {
    const p = a.length, seen = new Set();
    if (!p) return false;
    for (let i = 0; i < p; i++) {
      const l = (i + a[i]) % p;
      if (seen.has(l)) return false;
      seen.add(l);
    }
    return true;
  }

  // The same digits in an order that works, moving as few of them as possible.
  // A whole-number average guarantees there is one (Marshall Hall, 1952).
  function reorder(a) {
    const p = a.length;
    if (!p || sum(a) % p) return null;
    const left = new Map(), used = Array(p).fill(false), cur = [];
    for (const v of a) left.set(v, (left.get(v) || 0) + 1);
    let best = null, bestMoved = Infinity, budget = 2e6;
    const go = (i, moved) => {
      if (moved >= bestMoved || budget-- < 0) return;
      if (i === p) { best = cur.slice(); bestMoved = moved; return; }
      const order = [...left.keys()].sort((x, y) => (y === a[i]) - (x === a[i]) || y - x);
      for (const v of order) {
        const n = left.get(v), l = (i + v) % p;
        if (!n || used[l]) continue;
        left.set(v, n - 1); used[l] = true; cur.push(v);
        go(i + 1, moved + (v !== a[i]));
        cur.pop(); used[l] = false; left.set(v, n);
      }
    };
    go(0, 0);
    return best;
  }

  // Plays the digits from a cold start, one throw a beat, until something clashes.
  class Run {
    constructor(a) { this.a = a; this.t = 0; this.balls = 0; this.throws = []; this.land = new Map(); this.clash = null; }
    extend(to) {
      const p = this.a.length;
      while (!this.clash && this.t <= to) {
        const t = this.t, d = this.a[t % p], here = this.land.get(t) || [];
        if (here.length > 1 || (d === 0 && here.length)) { this.clash = { beat: t, from: here, empty: d === 0 }; break; }
        if (d > 0) {
          const ball = here.length ? here[0].ball : this.balls++;
          const th = { t, d, ball };
          this.throws.push(th);
          const at = this.land.get(t + d);
          if (at) at.push(th); else this.land.set(t + d, [th]);
        } else this.throws.push({ t, d, ball: -1 });
        this.land.delete(t);
        this.t++;
      }
      return this;
    }
  }

  function random(balls, len, max) {
    for (let k = 0; k < 20000; k++) {
      const a = Array.from({ length: len }, () => Math.floor(Math.random() * (max + 1)));
      if (sum(a) === balls * len && valid(a) && new Set(a).size > 1) return a;
    }
    return [balls];
  }

  const api = { parse, show, sum, valid, reorder, Run, random };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Siteswap = api;
})(typeof window !== 'undefined' ? window : globalThis);
