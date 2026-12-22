// Change ringing, the arithmetic part. No drawing or sound in here, so it can
// be checked from the command line as well as used by the page.
//
// Place notation: a change is written as the places that DON'T move. Every
// other bell swaps with its neighbour. '-' means nobody stays put.
// Nobody ever moves more than one place, because a real bell can't.

const METHODS = {
  minimus: { name: 'Plain Bob Minimus', bells: 4, extent: 24,
             lead: ['-', '14', '-', '14', '-', '14', '-'], plain: '12', bob: null },
  doubles: { name: 'Plain Bob Doubles', bells: 5, extent: 120,
             lead: ['5', '1', '5', '1', '5', '1', '5', '1', '5'], plain: '125', bob: '145' },
  minor:   { name: 'Plain Bob Minor', bells: 6, extent: 720,
             lead: ['-', '16', '-', '16', '-', '16', '-', '16', '-', '16', '-'], plain: '12', bob: '14' },
};

const rounds = n => Array.from({ length: n }, (_, i) => i + 1);

function change(row, places) {
  const stay = places === '-' ? [] : [...places].map(Number);
  const out = row.slice();
  for (let i = 0; i < row.length; i++) {
    if (stay.includes(i + 1)) continue;
    out[i] = row[i + 1]; out[i + 1] = row[i];   // swap this pair and step over it
    i++;
  }
  return out;
}

// A band: ask it for the next row, and tell it at any time that a bob is called.
// The call takes effect at the end of the current lead.
class Band {
  constructor(key) { this.m = METHODS[key]; this.reset(); }
  reset() {
    this.row = rounds(this.m.bells); this.i = 0; this.called = false;
    this.seen = new Map(); this.count = 0; this.calls = [];
  }
  // What the next row will be if nobody changes their mind about a call.
  peek() {
    const L = this.m.lead;
    return change(this.row, this.i < L.length ? L[this.i] : this.called && this.m.bob ? this.m.bob : this.m.plain);
  }
  next() {
    const L = this.m.lead;
    let pn, leadEnd = false, bob = false;
    if (this.i < L.length) pn = L[this.i++];
    else {
      leadEnd = true; bob = this.called && !!this.m.bob;
      pn = bob ? this.m.bob : this.m.plain;
      this.calls.push(bob ? 'B' : 'P'); this.called = false; this.i = 0;
    }
    this.row = change(this.row, pn);
    this.count++;
    const k = this.row.join('');
    const before = this.seen.get(k);            // rung already?
    if (before === undefined) this.seen.set(k, this.count);
    return { row: this.row, n: this.count, leadEnd, bob, before,
             home: k === rounds(this.m.bells).join('') };
  }
}

if (typeof module !== 'undefined') module.exports = { METHODS, rounds, change, Band };
