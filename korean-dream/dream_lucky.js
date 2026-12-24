(function (root) {
  'use strict';

  const ENDS = { '수': [1, 6], '화': [2, 7], '목': [3, 8], '금': [4, 9], '토': [5, 0] };
  const NEXT = { '목': '화', '화': '토', '토': '금', '금': '수', '수': '목' };
  const COLOR_EL = { '파랑': '목', '초록': '목', '빨강': '화', '노랑': '토', '흰색': '금', '검정': '수' };
  const MOOD_EL = { '좋음': '화', '슬픔': '금', '무서움': '수' };

  function pool(el) {
    const e = ENDS[el], out = [];
    for (let n = 1; n <= 45; n++) if (e.indexOf(n % 10) >= 0) out.push(n);
    return out;
  }

  function hash(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(list, k, rand, taken) {
    const arr = list.filter(n => !taken.has(n));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    const got = arr.slice(0, k);
    got.forEach(n => taken.add(n));
    return got;
  }

  function fromElements(els, seedStr) {
    if (!els.length) return [];
    const plan = els.length === 1 ? [[els[0], 4], [NEXT[els[0]], 2]]
      : els.length === 2 ? [[els[0], 3], [els[1], 3]]
      : [[els[0], 3], [els[1], 2], [els[2], 1]];
    const rand = rng(hash(seedStr));
    const taken = new Set();
    let out = [];
    for (const [el, k] of plan) out = out.concat(pick(pool(el), k, rand, taken));
    return out.sort((a, b) => a - b);
  }

  function symElement(symKo, data) {
    const s = (data.SYMBOLS || []).find(x => x.ko === symKo);
    return s && ENDS[s.element] ? s.element : null;
  }

  function forResult(raw, data) {
    if (!raw || !raw.primarySym) return null;
    const p = raw.parsed || {};
    const bind = (p.symBindings && p.symBindings[raw.primarySym]) || {};
    const color = (bind.color && bind.color[0]) || (p.global && p.global.color && p.global.color[0]) || null;
    const mood = raw.activeMood || null;
    const sources = [];
    const add = (kind, ko, el) => { if (el && !sources.some(x => x.el === el)) sources.push({ kind, ko, el }); };
    add('sym', raw.primarySym, symElement(raw.primarySym, data));
    if (raw.secondarySym) add('sym', raw.secondarySym, symElement(raw.secondarySym, data));
    if (color) add('color', color, COLOR_EL[color]);
    if (mood) add('mood', mood, MOOD_EL[mood]);
    if (!sources.length) return null;
    const seed = [raw.primarySym, raw.secondarySym || '', (bind.act || []).join(','), color || '', (bind.size || []).join(','),
      (bind.who || []).join(','), (bind.look || []).join(','), (bind.type || []).join(','), mood || ''].join('|');
    let numbers;
    if (sources.length === 1 && sources[0].kind === 'sym') {
      const base = forSymbol(sources[0].ko, sources[0].el);
      const taken = new Set(base);
      numbers = base.concat(pick(pool(sources[0].el), 2, rng(hash(seed)), taken)).sort((a, b) => a - b);
    } else {
      numbers = fromElements(sources.slice(0, 3).map(x => x.el), seed);
    }
    if (sources.length === 1) sources.push({ kind: 'next', ko: '', el: NEXT[sources[0].el] });
    return { numbers, sources: sources.slice(0, 3) };
  }

  function forSymbol(symKo, el) {
    if (!ENDS[el]) return [];
    const rand = rng(hash('dict|' + symKo));
    const taken = new Set();
    return pick(pool(el), 2, rand, taken).concat(pick(pool(NEXT[el]), 2, rand, taken)).sort((a, b) => a - b);
  }

  function endsLabel(el) {
    const e = ENDS[el];
    return e ? e.map(d => (d === 0 ? 10 : d)).join('·') : '';
  }

  root.DREAM_LUCKY_V2 = { ENDS, NEXT, COLOR_EL, MOOD_EL, pool, forResult, forSymbol, endsLabel, fromElements };
  if (typeof module !== 'undefined') module.exports = root.DREAM_LUCKY_V2;
})(typeof window !== 'undefined' ? window : globalThis);
