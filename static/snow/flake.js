/* Next to Nothing: a small snow crystal.
   The rules are the lattice model from Janko Gravner and David Griffeath,
   "Modeling snow crystal growth II" (2007), written from the paper: vapour diffuses,
   freezes at the edge, attaches when enough has gathered, and melts back a little.
   My changes: vapour is kept as whole numbers, so a flake is exactly repeatable
   and exactly symmetric; and the air is refreshed toward a dampness that follows
   the weather line. */
(function (root) {
  'use strict';
  var ONE = 1 << 22;                       // one unit of vapour
  var STEPS = 4200, LIMIT = 188, RADIUS = 200, MAX = 48;

  function Flake(R, opt) {
    opt = opt || {};
    this.R = R; var W = this.W = 2 * R + 3, N = W * W;
    this.a = new Uint8Array(N);            // 1 = ice, 2 = outside the world
    this.b = new Int32Array(N);            // half-frozen, at the edge
    this.c = new Int32Array(N);            // ice
    this.d = new Int32Array(N);            // vapour
    this.e = new Int32Array(N);
    this.t = new Uint16Array(N);           // when it froze
    this.nb = [1, -1, W, -W, W - 1, 1 - W];
    this.p = Object.assign({ rho0: .5, k: .003, mu: .07, g: .00005, al: .08, th: .025 }, opt.p || {});
    this.sector = new Uint8Array(N);
    this.cells = []; this.edge = []; this.inEdge = new Uint8Array(N);
    this.step_ = 0; this.count = 0; this.reach = 0; this.done = false;
    this.rad = new Uint16Array(N);
    var i, q, r;
    for (r = -R - 1; r <= R + 1; r++) for (q = -R - 1; q <= R + 1; q++) {
      i = (r + R + 1) * W + q + R + 1;
      var h = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
      this.rad[i] = h;
      if (h > R) { this.a[i] = 2; continue; }
      this.d[i] = Math.floor(this.p.rho0 * ONE);
      var x = q + r / 2, y = r * 0.8660254037844386;
      this.sector[i] = Math.floor(((Math.atan2(y, x) / (Math.PI / 3)) + 6.5 + 1e-9) % 6) % 6;
      this.cells.push(i);
    }
    this.cells = Int32Array.from(this.cells);
    this.o = (R + 1) * W + R + 1;
    this.freeze(this.o); this.c[this.o] = ONE; this.d[this.o] = 0;
  }
  Flake.prototype.freeze = function (i) {
    this.a[i] = 1; this.c[i] += this.b[i]; this.b[i] = 0; this.t[i] = Math.min(65535, this.step_);
    this.count++; if (this.rad[i] > this.reach) this.reach = this.rad[i];
    for (var k = 0; k < 6; k++) { var j = i + this.nb[k]; if (this.a[j] === 0 && !this.inEdge[j]) { this.inEdge[j] = 1; this.edge.push(j); } }
  };
  /* air: array of six {rho, beta, ...}, one per arm (usually all the same object) */
  Flake.prototype.step = function (air) {
    var a = this.a, b = this.b, c = this.c, d = this.d, e = this.e, W = this.W, p = this.p,
        cells = this.cells, n = cells.length, i, j, k, x, s, own, sec = this.sector, nb = this.nb;
    var same = air[0] === air[1] && air[0] === air[2] && air[0] === air[3] && air[0] === air[4] && air[0] === air[5];
    var T = new Int32Array(6), rate = p.rate; for (k = 0; k < 6; k++) T[k] = Math.floor(air[k].rho * ONE);
    // vapour spreads: average with the six neighbours; ice gives back what you bring
    for (k = 0; k < n; k++) {
      i = cells[k]; if (a[i] === 1) continue; own = d[i];
      s = own + (a[i + 1] ? own : d[i + 1]) + (a[i - 1] ? own : d[i - 1]) + (a[i + W] ? own : d[i + W]) +
          (a[i - W] ? own : d[i - W]) + (a[i + W - 1] ? own : d[i + W - 1]) + (a[i - W + 1] ? own : d[i - W + 1]);
      x = (s / 7) | 0;
      e[i] = x + (((T[sec[i]] - x) * rate) | 0);
    }
    this.d = e; this.e = d; d = this.d;
    var E = this.edge, m = E.length, join = [];
    for (k = 0; k < m; k++) {                         // freezing
      i = E[k]; own = d[i]; x = Math.floor(own * p.k); c[i] += x; b[i] += own - x; d[i] = 0;
    }
    for (k = 0; k < m; k++) {                         // attachment
      i = E[k]; var c6 = 0, near = d[i];
      for (j = 0; j < 6; j++) { x = i + nb[j]; if (a[x] === 1) c6++; else near += d[x]; }
      var A = air[sec[i]], ok;
      if (c6 >= 4) ok = true;
      else if (c6 === 3) ok = b[i] >= ONE || (near < p.th * ONE && b[i] >= p.al * ONE);
      else ok = b[i] >= A.beta * ONE;
      if (ok) join.push(i);
    }
    this.step_++;
    if (join.length) {
      for (k = 0; k < join.length; k++) this.freeze(join[k]);
      var out = []; E = this.edge;
      for (k = 0; k < E.length; k++) if (a[E[k]] === 0) out.push(E[k]); else this.inEdge[E[k]] = 0;
      this.edge = E = out;
    }
    for (k = 0; k < E.length; k++) {                  // a little melts back
      i = E[k]; x = Math.floor(b[i] * air[sec[i]].mu); s = Math.floor(c[i] * p.g); b[i] -= x; c[i] -= s; d[i] += x + s;
    }
  };
  /* break an arm off beyond a given distance from the middle */
  Flake.prototype.snap = function (arm, from) {
    var i, j, k, n = this.cells.length, lost = 0;
    for (k = 0; k < n; k++) {
      i = this.cells[k];
      if (this.sector[i] === arm && this.rad[i] > from && this.a[i] !== 2) {
        if (this.a[i] === 1) { this.a[i] = 0; this.count--; lost++; this.d[i] = 0; }
        this.b[i] = 0; this.c[i] = 0; this.t[i] = 0;
      }
    }
    this.edge = []; this.inEdge.fill(0); this.reach = 0;
    for (k = 0; k < n; k++) {
      i = this.cells[k];
      if (this.a[i] === 1) { if (this.rad[i] > this.reach) this.reach = this.rad[i]; continue; }
      for (j = 0; j < 6; j++) if (this.a[i + this.nb[j]] === 1) { this.inEdge[i] = 1; this.edge.push(i); break; }
      if (!this.inEdge[i]) { this.b[i] = 0; this.c[i] = 0; }
    }
    return lost;
  };
  /* A message is weather: a is the driest, z the dampest, and a space or a mark holds the last one.
     Every message lasts the same time, so a longer one changes faster. */
  function weather(text) {
    var out = [], last = 12, s = String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    Array.from(s).slice(0, MAX).forEach(function (ch) {
      var c = ch.codePointAt(0);
      if (c >= 97 && c <= 122) last = c - 97; else if (/\p{L}|\p{N}/u.test(ch)) last = c % 26;
      out.push(last);
    });
    return out.length ? out : [last];
  }
  function air(v) { var w = v / 25; return { rho: .36 + .26 * w, beta: 1.7 - .5 * w, mu: .06 }; }
  var AIR = []; for (var v = 0; v < 26; v++) AIR.push(air(v));
  /* skies: one weather for all the arms, or six */
  function Growing(skies) {
    this.skies = skies; this.six = skies.length === 6;
    this.flake = new Flake(RADIUS, { p: { rho0: .5, rate: .0008 } });
  }
  Growing.prototype.now = function (sky) { return Math.min(sky.length - 1, Math.floor(this.flake.step_ * sky.length / STEPS)); };
  Growing.prototype.over = function () { return this.flake.step_ >= STEPS || this.flake.reach >= LIMIT; };
  Growing.prototype.step = function () {
    var self = this, A;
    if (this.over()) return false;
    if (this.six) A = this.skies.map(function (s) { return AIR[s[self.now(s)]]; });
    else { A = AIR[this.skies[0][this.now(this.skies[0])]]; A = [A, A, A, A, A, A]; }
    this.flake.step(A); return true;
  };
  root.Flake = Flake; Flake.ONE = ONE;
  root.Snow = { Flake: Flake, Growing: Growing, weather: weather, STEPS: STEPS, MAX: MAX, RADIUS: RADIUS };
})(typeof module !== 'undefined' ? module.exports : window);
