// "As Time Goes By", words and music by Herman Hupfeld, copyright 1931 by Harms Inc.
// In the US public domain from 1 January 2027.
// Voice line and chord symbols read by eye from a scan of the printed sheet music:
// https://archive.org/details/SM001864
//
// A bar is a string of syllable/note/length. Lengths are sixteenths; a bar is 16.
// "-" at the end of a syllable joins it to the next one. "_" is a rest. Flats are written b.
// Chords are name@beat, counted in quarters from 0.
(function (root) {
  const A = [
    ['must/Ab4/3 re-/G4/1 mem-/F4/3 ber/Eb4/1 this,/F4/6 a/G4/2', 'Fm7@0 Bb7@2'],
    ['kiss/Bb4/3 is/Ab4/1 still/G4/3 a/F4/1 kiss,/Ab4/6 |A/Bb4/2', 'Bbm6@0 Bb7@2'],
    ['sigh/Eb5/3 is/D5/1 just/C5/3 a/Bb4/1 sigh;/C5/8', 'Eb@0 Bb+@1 Eb@2'],
    ['_//12 |The/D5/4', 'Gm@3'],
    ['fun-/F5/3 da-/Eb5/1 men-/D5/3 tal/C5/1 things/D5/4 ap-/Eb5/4', 'F7@0'],
    ['ply,/Bb4/4 |As/Bb4/4 time/Eb4/4 goes/F4/4', 'Bb7sus4@0 Bb7@1 Fm7@2 Bb7@3'],
  ];
  const withWords = (bars, words) => {          // same tune, new words, bar by bar
    return bars.map(([line, ch], i) => {
      const w = words[i].split(' ');
      return [line.split(' ').map((t, j) => w[j] + t.slice(t.indexOf('/'))).join(' '), ch];
    });
  };

  const verse = {
    name: 'verse', bpm: 84, pickup: 'This/G4/2',
    bars: [
      ['day/Bb4/2 and/Bb4/2 age/Bb4/2 we’re/Bb4/2 liv-/C5/2 ing/C5/2 in/C5/2 gives/C5/2', 'Eb@0 Cm@2'],
      ['cause/Eb5/2 for/Eb5/2 ap-/Eb5/2 pre-/Eb5/2 hen-/D5/2 sion,/C5/4 |With/Bb4/2', 'Fm7@0 Bb7@2'],
      ['speed/D5/2 and/D5/2 new/D5/2 in-/D5/2 ven-/C5/2 tion,/Bb4/4 and/Ab4/2', 'Ebmaj7@0 Eb@2'],
      ['things/C5/2 like/C5/2 third/C5/2 di-/C5/2 men-/Bb4/2 sion,/Ab4/2 |Yet,/G4/2 we/Ab4/2', 'C+@0 C7@2'],
      ['get/F4/2 a/F4/2 tri-/F4/2 fle/F4/2 wear-/Bb4/2 y,/Bb4/4 with/Ab4/2', 'Fm@0 Fm7@1 Bb7@2'],
      ['Mis-/G4/2 ter/G4/2 Ein-/G4/2 stein’s/G4/2 the-/C5/2 ’ry,/C5/2 |So/Bb4/2 we/C5/2', 'Eb@0 G7@1 Cm@2 Eb@3 C7b5@3.5'],
      ['must/D5/2 get/D5/2 down/D5/2 to/D5/2 earth,/D5/2 at/C5/2 times/Bb4/2 re-/C5/2', 'Bb@0 D7@2'],
      ['lax,/D5/2 re-/D5/2 lieve/D5/2 the/D5/2 ten-/D5/2 sion./Bb4/4 |No/Bb4/2', 'Gm@0 D7@1 Bb7@2'],
      ['mat-/C5/2 ter/C5/2 what/C5/2 the/C5/2 pro-/D5/2 gress,/F5/4 or/D5/2', 'Fm@0 Fm7@1 Bb7@2'],
      ['what/Bb4/2 may/Bb4/2 yet/Bb4/2 be/Bb4/2 proved,/C5/6 |The/G4/2', 'Eb@0 Gm@1 Cm@2'],
      ['sim-/Ab4/2 ple/Ab4/2 facts/Ab4/2 of/Ab4/2 life/C5/2 are/Eb5/2 such/C5/2 they/Ab4/2', 'Fm@0'],
      ['can-/F4/2 not/F4/2 be/F4/2 re-/F4/2 moved./Bb4/6 |You/G4/2', 'Fm7@0 Abm6@1 Bb7@2'],
    ],
  };

  const refrain = {
    name: 'refrain', bpm: 92, pickup: 'You/G4/2',
    bars: [
      ...A,
      ['by./G4/16', 'Eb@0'],
      ['_//14 |And/G4/2', 'Eb@0'],

      ...withWords(A, ['when two lov- ers woo, they', 'still say, “I love you,” |On', 'that you can re- ly;',
        '_ |No', 'mat- ter what the fu- ture', 'brings, |As time goes']),
      ['by./Eb4/16', 'Eb@0 Ab@2 Abm@3'],
      ['_//16', 'Eb@0 Eb7@2'],

      ['|Moon-/Eb4/2 light/F4/2 and/Eb4/2 love/C5/6 songs/C5/4', 'Ab@0'],
      ['nev-/C5/3 er/Db5/1 out/C5/3 of/B4/1 date,/C5/8', 'C7@0'],
      ['|Hearts/F4/2 full/G4/2 of/F4/2 pas-/C5/6 sion,/C5/4', 'Fm@0'],
      ['jeal-/C5/3 ous-/D5/1 y/C5/3 and/B4/1 hate;/C5/8', 'Adim@0'],
      ['|Wo-/G4/2 man/Ab4/2 needs/G4/2 man/Eb5/6 and/Eb5/4', 'Cm@0 Ab7@2'],
      ['man/Eb5/3 must/D5/1 have/Eb5/3 his/D5/1 mate,/F5/4 |That/D5/4', 'F7@0'],
      ['no/C5/4 one/C5/4 can/G4/4 de-/G4/4', 'Bb7@0 Edim@2'],
      ['ny./Bb4/12 _//2 |It’s/G4/2', 'Bb7@0'],

      ['still/Ab4/3 the/G4/1 same/F4/3 old/Eb4/1 sto-/F4/2 ry,/F4/4 a/G4/2', 'Fm7@0 Bb7@2'],
      ['fight/Bb4/3 for/Ab4/1 love/G4/3 and/F4/1 glo-/Ab4/2 ry,/Ab4/4 |A/Bb4/2', 'Bbm6@0 Bb7@2'],
      ['case/Eb5/3 of/D5/1 do/C5/3 or/Bb4/1 die!/C5/8', 'Eb@0 Bb+@1 Eb@2'],
      ['_//12 |The/D5/4', 'Gm@3'],
      ['world/F5/3 will/Eb5/1 al-/D5/3 ways/C5/1 wel-/D5/4 come/Eb5/4', 'F7@0'],
      ['lov-/Bb4/4 ers,/Bb4/8 |As/G4/4', 'Eb@0 Edim@3'],
      ['time/Bb4/8 goes/Bb4/8', 'Fm7@0 Bb@2 Bb+@3'],
      ['by./Eb5/14 _//2', 'Eb@0 Db7@1 Eb@2'],
    ],
  };
  // The verse's last bar already carries the refrain's pickup, so playing straight through skips it.

  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const pc = s => (PC[s[0]] + (s[1] === 'b' ? 11 : 0)) % 12;
  const midi = s => pc(s) + 12 * (Number(s.slice(-1)) + 1);
  const SHAPE = {
    '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], m6: [0, 3, 7, 9],
    '+': [0, 4, 8], dim: [0, 3, 6, 9], '7b5': [0, 4, 6, 10], '7sus4': [0, 5, 7, 10],
  };
  const chord = s => {
    const r = s[1] === 'b' ? s.slice(0, 2) : s[0], shape = SHAPE[s.slice(r.length)];
    if (!shape) throw new Error('chord ' + s);
    const p = pc(r);
    return { bass: 36 + p, notes: shape.map(i => 51 + (p + i - 3 + 12) % 12) };    // upper notes from Eb3 to D4
  };

  const note = t => { const [w, n, d] = t.split('/'); return { w: w.replace('|', ''), brk: w[0] === '|', m: n ? midi(n) : null, d: +d }; };

  // Flatten to timed events. from: 'verse' or 'refrain'.
  function score(from) {
    const notes = [], chords = []; let t = 0;
    const parts = from === 'verse' ? [verse, refrain] : [refrain];
    parts.forEach((p, k) => {
      const q = 60 / p.bpm, s = q / 4;
      const put = x => { if (x.m !== null) notes.push({ t, dur: x.d * s, m: x.m, w: x.w, brk: x.brk, part: p.name }); t += x.d * s; };
      if (k === 0) put(note(p.pickup));
      p.bars.forEach(([line, ch], b) => {
        const t0 = t, list = ch.split(' ').map(c => c.split('@'));
        list.forEach(([c, at], i) => {
          const end = i + 1 < list.length ? +list[i + 1][1] : 4;
          chords.push({ t: t0 + at * q, dur: (end - at) * q, name: c, ...chord(c) });
        });
        line.split(' ').forEach(x => put(note(x)));
        if (Math.abs(t - t0 - 4 * q) > 1e-6) throw new Error(p.name + ' bar ' + (b + 1) + ' is not four beats');
      });
    });
    notes.forEach(n => { if (n.w === 'You' && from === 'verse') n.part = 'refrain'; });
    return { notes, chords, end: t };
  }
  root.Song = { score, midi, chord, verse, refrain };
})(typeof window === 'undefined' ? globalThis : window);
