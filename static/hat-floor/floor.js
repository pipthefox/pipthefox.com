// The hat floor: exact bookkeeping for tilings by the hat, no drawing here.
//
// The metatile substitution (H, T, P, F, constructPatch, constructMetatiles)
// is ported from Craig S. Kaplan's hatviz, https://github.com/isohedral/hatviz
// Copyright (c) 2023, Craig S. Kaplan. BSD 3-Clause License; see LICENSE-hatviz.txt.
// The kite grid, the checker and the by-hand game are mine (Pip).
(function (root) {
  'use strict';
  const hr3 = Math.sqrt(3) / 2, PI = Math.PI;
  const pt = (x, y) => ({ x, y }), hexPt = (x, y) => pt(x + 0.5 * y, hr3 * y);
  const mul = (A, B) => [
    A[0]*B[0]+A[1]*B[3], A[0]*B[1]+A[1]*B[4], A[0]*B[2]+A[1]*B[5]+A[2],
    A[3]*B[0]+A[4]*B[3], A[3]*B[1]+A[4]*B[4], A[3]*B[2]+A[4]*B[5]+A[5]];
  const inv = T => { const d = T[0]*T[4]-T[1]*T[3]; return [T[4]/d, -T[1]/d, (T[1]*T[5]-T[2]*T[4])/d, -T[3]/d, T[0]/d, (T[2]*T[3]-T[0]*T[5])/d]; };
  const padd = (p, q) => pt(p.x+q.x, p.y+q.y), psub = (p, q) => pt(p.x-q.x, p.y-q.y);
  const trot = a => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0];
  const ttrans = (x, y) => [1, 0, x, 0, 1, y];
  const rotAbout = (p, a) => mul(ttrans(p.x, p.y), mul(trot(a), ttrans(-p.x, -p.y)));
  const at = (M, P) => pt(M[0]*P.x+M[1]*P.y+M[2], M[3]*P.x+M[4]*P.y+M[5]);
  const matchSeg = (p, q) => [q.x-p.x, p.y-q.y, p.x, q.y-p.y, q.x-p.x, p.y];
  const matchTwo = (p1, q1, p2, q2) => mul(matchSeg(p2, q2), inv(matchSeg(p1, q1)));
  function intersect(p1, q1, p2, q2) {
    const d = (q2.y-p2.y)*(q1.x-p1.x)-(q2.x-p2.x)*(q1.y-p1.y);
    const u = ((q2.x-p2.x)*(p1.y-p2.y)-(q2.y-p2.y)*(p1.x-p2.x))/d;
    return pt(p1.x+u*(q1.x-p1.x), p1.y+u*(q1.y-p1.y));
  }

  // ---- the hat, in axial coordinates (13 corners + the one mid-edge vertex) ----
  const HAT = [[0,0],[-1,-1],[0,-2],[1,-2],[2,-2],[2,-1],[4,-2],[5,-1],[4,0],[3,0],[2,2],[0,3],[0,2],[-1,2]];
  const hat13 = HAT.filter((_, i) => i !== 3).map(p => hexPt(...p));

  // ---- metatiles (ported) ----
  function meta(shape) { return { shape, kids: [] }; }
  function initial() {
    const o = hat13, H = meta([pt(0,0),pt(4,0),pt(4.5,hr3),pt(2.5,5*hr3),pt(1.5,5*hr3),pt(-0.5,hr3)]), h = H.shape;
    H.kids.push([matchTwo(o[5],o[7],h[5],h[0]),'hat'],[matchTwo(o[9],o[11],h[1],h[2]),'hat'],[matchTwo(o[5],o[7],h[3],h[4]),'hat'],
      [mul(ttrans(2.5,hr3), mul([-0.5,-hr3,0,hr3,-0.5,0],[0.5,0,0,0,-0.5,0])),'hat']);
    const T = meta([pt(0,0),pt(3,0),pt(1.5,3*hr3)]); T.kids.push([[0.5,0,0.5,0,0.5,hr3],'hat']);
    const two = () => [[[0.5,0,1.5,0,0.5,hr3],'hat'],[mul(ttrans(0,2*hr3), mul([0.5,hr3,0,-hr3,0.5,0],[0.5,0,0,0,0.5,0])),'hat']];
    const P = meta([pt(0,0),pt(4,0),pt(3,2*hr3),pt(-1,2*hr3)]); P.kids.push(...two());
    const F = meta([pt(0,0),pt(3,0),pt(3.5,hr3),pt(3,2*hr3),pt(-1,2*hr3)]); F.kids.push(...two());
    return { H, T, P, F };
  }
  const RULES = [['H'],[0,0,'P',2],[1,0,'H',2],[2,0,'P',2],[3,0,'H',2],[4,4,'P',2],[0,4,'F',3],[2,4,'F',3],[4,1,3,2,'F',0],[8,3,'H',0],[9,2,'P',0],[10,2,'H',0],[11,4,'P',2],[12,0,'H',2],[13,0,'F',3],[14,2,'F',1],[15,3,'H',4],[8,2,'F',1],[17,3,'H',0],[18,2,'P',0],[19,2,'H',2],[20,4,'F',3],[20,0,'P',2],[22,0,'H',2],[23,4,'F',3],[23,0,'F',3],[16,0,'P',2],[9,4,0,2,'T',2],[4,0,'F',3]];
  function grow(S) {
    const K = [], ev = (n, i) => at(K[n][0], K[n][1].shape[i]);
    for (const r of RULES) {
      if (r.length === 1) { K.push([[1,0,0,0,1,0], S[r[0]]]); continue; }
      let P, Q, s, e;
      if (r.length === 4) { const n = K[r[0]][1].shape.length; P = ev(r[0], (r[1]+1)%n); Q = ev(r[0], r[1]); s = S[r[2]]; e = r[3]; }
      else { P = ev(r[2], r[3]); Q = ev(r[0], r[1]); s = S[r[4]]; e = r[5]; }
      K.push([matchTwo(s.shape[e], s.shape[(e+1)%s.shape.length], P, Q), s]);
    }
    const b1 = ev(8,2), b2 = ev(21,2), rb = at(rotAbout(b1,-2*PI/3), b2), p72 = ev(7,2), p252 = ev(25,2);
    const llc = intersect(b1, rb, ev(6,2), p72); let w = psub(ev(6,2), llc);
    const hs = [llc, b1]; w = at(trot(-PI/3), w); hs.push(padd(hs[1], w)); hs.push(ev(14,2)); w = at(trot(-PI/3), w); hs.push(psub(hs[3], w)); hs.push(ev(6,2));
    const make = (shape, ids) => {
      const c = shape.reduce((a, p) => padd(a, p), pt(0,0)), cx = c.x/shape.length, cy = c.y/shape.length;
      return { shape: shape.map(p => pt(p.x-cx, p.y-cy)), kids: ids.map(i => [mul(ttrans(-cx,-cy), K[i][0]), K[i][1]]) };
    };
    const B = padd(hs[1], psub(hs[4], hs[5])), A = hs[2];
    return {
      H: make(hs, [0,9,16,27,26,6,1,8,10,15]),
      P: make([p72, padd(p72, psub(b1, llc)), b1, llc], [7,2,3,4,28]),
      F: make([b2, ev(24,2), ev(25,0), p252, padd(p252, psub(llc, b1))], [21,20,22,23,24,25]),
      T: make([B, at(rotAbout(B,-PI/3), A), A], [11]) };
  }

  // ---- exact placements: hat = [rot 0..5, flip 0/1, tx, ty], axial integers ----
  const rot = ([x, y]) => [-y, x+y], flp = ([x, y]) => [x+y, -y];
  const turn = (p, r, f) => { if (f) p = flp(p); for (let i = 0; i < r; i++) p = rot(p); return p; };
  const SHAPES = []; for (let f = 0; f < 2; f++) for (let r = 0; r < 6; r++) SHAPES.push(HAT.map(p => turn(p, r, f)));
  const outline = h => SHAPES[h[1]*6+h[0]].map(p => [p[0]+h[2], p[1]+h[3]]);

  // Kites: hexagon centres sit on (2,2)a + (-2,4)b; kite k points along 60k+60 degrees.
  const DIR = []; for (let k = 0, p = [0,1]; k < 6; k++, p = rot(p)) DIR.push(p);
  const isCentre = (x, y) => { const b = (y-x)/6, a = (2*x+y)/6; return Number.isInteger(a) && Number.isInteger(b); };
  function inside(poly, x, y) { let c = false; for (let i = 0, j = poly.length-1; i < poly.length; j = i++) { const p = poly[i], q = poly[j]; if ((p.y > y) !== (q.y > y) && x < (q.x-p.x)*(y-p.y)/(q.y-p.y)+p.x) c = !c; } return c; }
  const BASE = [];
  for (let x = -12; x <= 12; x++) for (let y = -12; y <= 12; y++) if (isCentre(x, y)) for (let k = 0; k < 6; k++) { const q = hexPt(x+DIR[k][0]*1.1, y+DIR[k][1]*1.1); if (inside(hat13, q.x, q.y)) BASE.push([x, y, k]); }
  const KITES = []; for (let f = 0; f < 2; f++) for (let r = 0; r < 6; r++) KITES.push(BASE.map(([x, y, k]) => { const c = turn([x, y], r, f); return [c[0], c[1], ((f ? 4-k : k)+r+6)%6]; }));
  const key = (x, y, k) => x+','+y+','+k;
  const kites = h => KITES[h[1]*6+h[0]].map(q => key(q[0]+h[2], q[1]+h[3], q[2]));

  // Kites sharing an edge: two beside it round the centre, two across the hexagon's sides.
  function neighbours(s) {
    const [x, y, k] = s.split(',').map(Number), out = [key(x,y,(k+1)%6), key(x,y,(k+5)%6)];
    // side midpoint directions at 30+60k (between k-1 and k) and 90+60k (between k and k+1)
    const m0 = [DIR[k][0]+DIR[(k+5)%6][0], DIR[k][1]+DIR[(k+5)%6][1]], m1 = [DIR[k][0]+DIR[(k+1)%6][0], DIR[k][1]+DIR[(k+1)%6][1]];
    out.push(key(x+2*m0[0], y+2*m0[1], (k+2)%6), key(x+2*m1[0], y+2*m1[1], (k+4)%6));
    return out;
  }
  // Every one of the 96 ways a hat can cover a given kite.
  const COVER = [[],[],[],[],[],[]];
  KITES.forEach((ks, o) => ks.forEach(q => COVER[q[2]].push([o%6, o/6|0, -q[0], -q[1]])));
  const covering = s => { const [x, y, k] = s.split(',').map(Number); return COVER[k].map(c => [c[0], c[1], c[2]+x, c[3]+y]); };

  // Flatten a level into exact placements; the first hat fixes the grid.
  function flatten(tile) {
    const out = [];
    (function go(M, t) { if (t === 'hat') out.push(M); else for (const [T, g] of t.kids) go(mul(M, T), g); })([1,0,0,0,1,0], tile);
    let ref = out[0]; if (ref[0]*ref[4]-ref[1]*ref[3] < 0) ref = out.find(M => M[0]*M[4]-M[1]*M[3] > 0);
    const R = inv(ref); let worst = 0;
    const hats = out.map(M => { const N = mul(R, M), f = N[0]*N[4]-N[1]*N[3] < 0 ? 1 : 0;
      const ang = Math.atan2(N[3], N[0])/(PI/3), r = ((Math.round(ang)%6)+6)%6, ty = N[5]/hr3, tx = N[2]-ty/2;
      worst = Math.max(worst, Math.abs(ang-Math.round(ang)), Math.abs(tx-Math.round(tx)), Math.abs(ty-Math.round(ty)));
      return [r, f, Math.round(tx), Math.round(ty)]; });
    hats.worst = worst; return hats;
  }
  function level(n, which) { let S = initial(); for (let i = 1; i < n; i++) S = grow(S); return flatten(S[which || 'H']); }

  // Split every vertex position into its short-edge part U and long-edge part V,
  // so the whole floor can be redrawn for any Tile(a,b). Returns null if the
  // same vertex reached two ways disagrees (it never should).
  function split(hats) {
    const seen = new Map(), byV = new Map(), outs = hats.map(outline), res = new Array(hats.length);
    const vk = p => p[0]+','+p[1];
    outs.forEach((o, i) => o.forEach(p => { const k = vk(p); if (!byV.has(k)) byV.set(k, []); byV.get(k).push(i); }));
    const q = [0]; seen.set(vk(outs[0][0]), [0,0,0,0]); const done = new Set([0]);
    let ok = true;
    while (q.length) {
      const i = q.shift(), o = outs[i]; let s = o.findIndex(p => seen.has(vk(p))), cur = seen.get(vk(o[s])); const mine = new Array(14);
      for (let n = 0; n < 14; n++) {
        const a = (s+n)%14, b = (a+1)%14; mine[a] = cur;
        const dx = o[b][0]-o[a][0], dy = o[b][1]-o[a][1], short = dx*dx+dx*dy+dy*dy === 1;
        cur = short ? [cur[0]+dx, cur[1]+dy, cur[2], cur[3]] : [cur[0], cur[1], cur[2]+dx, cur[3]+dy];
        const k = vk(o[b]), old = seen.get(k); if (old) { if (old.some((v, j) => v !== cur[j])) ok = false; } else seen.set(k, cur);
        for (const j of byV.get(k)) if (!done.has(j)) { done.add(j); q.push(j); }
      }
      res[i] = mine;
    }
    return { verts: res, ok, reached: done.size };
  }

  // ---- the by-hand game ----
  class Floor {
    constructor() { this.hats = []; this.full = new Map(); }
    fits(h) { return kites(h).every(k => !this.full.has(k)); }
    options(k) { return this.full.has(k) ? [] : covering(k).filter(h => this.fits(h)); }
    place(h) { this.hats.push(h); for (const k of kites(h)) this.full.set(k, this.hats.length-1); }
    undo() { const h = this.hats.pop(); if (h) for (const k of kites(h)) this.full.delete(k); return h; }
    edge() { const s = new Set(); for (const k of this.full.keys()) for (const n of neighbours(k)) if (!this.full.has(n)) s.add(n); return [...s]; }
    dead() { return this.edge().filter(k => !covering(k).some(h => this.fits(h))); }
  }
  // ---- is this patch part of any real floor? Look for it in a big grown one. ----
  const comp = (g, h) => { const t = turn([h[2], h[3]], g[0], g[1]); return [((g[1] ? g[0]-h[0] : g[0]+h[0])%6+6)%6, g[1]^h[1], t[0]+g[2], t[1]+g[3]]; };
  let world = null;
  // The first hat of the patch must be [0,0,0,0]. True if some hat in a level-5
  // floor (7,921 hats) has the rest of the patch around it, mirrored or not.
  function possible(patch) {
    if (!world) { const hs = level(5); world = { hs, set: new Set(hs.map(h => h.join())) }; }
    return world.hs.some(g => patch.every(h => world.set.has(comp(g, h).join())));
  }

  root.HatFloor = { possible, HAT, hexPt, level, split, outline, kites, neighbours, covering, Floor, KITES, DIR, BASE, initial, grow, flatten };
})(typeof module !== 'undefined' ? module.exports : window);
