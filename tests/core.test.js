// Unit tests for core.js and content validation for every unit file. Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const C = require('../core.js');

const ROOT = path.join(__dirname, '..');
const seeded = (seed = 1) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

function loadCourse() {
  const ctx = { window: { GEOH_CORE: C }, console, Math, Date, document: { querySelector: () => null, querySelectorAll: () => [] } };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'course.js'), 'utf8'), ctx);
  ctx.GEOH = ctx.window.GEOH;
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'fig.js'), 'utf8'), ctx);
  ctx.GEOFIG = ctx.window.GEOFIG;
  for (const f of ctx.GEOH.unitFiles) vm.runInContext(fs.readFileSync(path.join(ROOT, 'units', f), 'utf8'), ctx, { filename: f });
  return ctx.GEOH;
}

const SEMS = [
  { id: 's1', start: '2026-08-01', cutoff: '2026-12-11', final: '2026-12-16' },
  { id: 's2', start: '2026-12-12', cutoff: '2027-05-21', final: '2027-05-26' }
];

test('shuffle keeps every element, does not mutate input, and is deterministic with a seeded rng', () => {
  const a = [1, 2, 3, 4, 5, 6, 7, 8];
  const s1 = C.shuffle(a, seeded(42)), s2 = C.shuffle(a, seeded(42));
  assert.deepEqual([...s1].sort(), [...a].sort());
  assert.deepEqual(a, [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(s1, s2);
  assert.deepEqual(C.shuffle([]), []);
  assert.deepEqual(C.shuffle([9]), [9]);
});

test('semOf: inclusive boundaries, gaps and out-of-range dates', () => {
  const at = d => C.semOf({ date: d }, SEMS).id;
  assert.equal(at('2026-08-01'), 's1', 'start day is inside');
  assert.equal(at('2026-12-11'), 's1', 'cutoff day is inside');
  assert.equal(at('2026-12-12'), 's2', 'day after cutoff rolls to next semester');
  assert.equal(at('2027-05-21'), 's2');
  assert.equal(at('2025-01-01'), 's1', 'before the first semester -> first');
  assert.equal(at('2028-01-01'), 's2', 'after the last semester -> last');
  const gap = [{ id: 'a', start: '2026-01-01', cutoff: '2026-01-31' }, { id: 'b', start: '2026-03-01', cutoff: '2026-03-31' }];
  assert.equal(C.semOf({ date: '2026-02-15' }, gap).id, 'b', 'a date in a gap goes to the next semester');
  assert.equal(C.semOf({ date: '2026-01-01' }, []), null);
});

test('unitsIn filters by semester and sorts by date', () => {
  const units = [{ id: 'c', date: '2026-11-01' }, { id: 'a', date: '2026-09-01' }, { id: 'z', date: '2027-02-01' }, { id: 'b', date: '2026-10-01' }];
  assert.deepEqual(C.unitsIn(SEMS[0], units, SEMS).map(u => u.id), ['a', 'b', 'c']);
  assert.deepEqual(C.unitsIn(SEMS[1], units, SEMS).map(u => u.id), ['z']);
  assert.deepEqual(C.unitsIn(SEMS[1], [], SEMS), []);
});

test('buildQs takes the first option as the answer and gives unique ids', () => {
  const qs = C.buildQs({ id: 'u', questions: [['t', 'Q1?', ['right', 'w1', 'w2', 'w3'], 'because'], ['t', 'Q2?', ['r2', 'x', 'y', 'z'], 'e']] });
  assert.equal(qs[0].a, 'right');
  assert.equal(qs[1].id, 'u-1');
  assert.equal(qs[0].unit, 'u');
  assert.deepEqual(C.buildQs({ id: 'empty' }), []);
});

const mkPool = (spec) => Object.entries(spec).flatMap(([t, n]) => Array.from({ length: n }, (_, i) => ({ id: `${t}${i}`, t })));

test('pickExam: exact count, no duplicates, balanced across buckets', () => {
  const pool = mkPool({ a: 10, b: 10, c: 10, d: 10 });
  const pick = C.pickExam(pool, 20, q => q.t, seeded(7));
  assert.equal(pick.length, 20);
  assert.equal(new Set(pick.map(q => q.id)).size, 20);
  const counts = pick.reduce((m, q) => ((m[q.t] = (m[q.t] || 0) + 1), m), {});
  assert.deepEqual(Object.values(counts).sort(), [5, 5, 5, 5]);
});

test('pickExam: uneven buckets still fill up and include every bucket', () => {
  const pool = mkPool({ big: 30, small: 2, tiny: 1 });
  const pick = C.pickExam(pool, 25, q => q.t, seeded(3));
  assert.equal(pick.length, 25);
  const ts = new Set(pick.map(q => q.t));
  assert.ok(ts.has('small') && ts.has('tiny') && ts.has('big'));
});

test('pickExam: edge sizes (n > pool, n = 0, empty pool, negative n)', () => {
  const pool = mkPool({ a: 3 });
  assert.equal(C.pickExam(pool, 50, q => q.t).length, 3);
  assert.equal(C.pickExam(pool, 0, q => q.t).length, 0);
  assert.equal(C.pickExam([], 10, q => q.t).length, 0);
  assert.equal(C.pickExam(pool, -5, q => q.t).length, 0);
});

test('pickExam is random across seeds (not always the same order)', () => {
  const pool = mkPool({ a: 20, b: 20 });
  const one = C.pickExam(pool, 10, q => q.t, seeded(1)).map(q => q.id).join();
  const two = C.pickExam(pool, 10, q => q.t, seeded(99)).map(q => q.id).join();
  assert.notEqual(one, two);
});

test('gradeOf: boundaries', () => {
  assert.equal(C.gradeOf(100), 'A'); assert.equal(C.gradeOf(90), 'A'); assert.equal(C.gradeOf(89), 'B');
  assert.equal(C.gradeOf(80), 'B'); assert.equal(C.gradeOf(79), 'C'); assert.equal(C.gradeOf(70), 'C');
  assert.equal(C.gradeOf(69), 'D'); assert.equal(C.gradeOf(60), 'D'); assert.equal(C.gradeOf(59), 'F'); assert.equal(C.gradeOf(0), 'F');
});

test('scoreExam: correct, wrong, unanswered, breakdown and weak areas', () => {
  const q = (t, a) => ({ t, a });
  const items = [
    { q: q('x', 'A'), opts: ['B', 'A'], ans: 1 },   // right
    { q: q('x', 'A'), opts: ['A', 'B'], ans: 1 },   // wrong
    { q: q('y', 'A'), opts: ['A', 'B'], ans: null }, // unanswered counts wrong
    { q: q('y', 'A'), opts: ['A', 'B'], ans: 0 },   // right
    { q: q('z', 'A'), opts: ['A', 'B'], ans: 0 }    // right
  ];
  const r = C.scoreExam(items, it => it.t);
  assert.equal(r.correct, 3); assert.equal(r.total, 5); assert.equal(r.pct, 60); assert.equal(r.grade, 'D');
  assert.deepEqual(r.by, { x: { c: 1, n: 2 }, y: { c: 1, n: 2 }, z: { c: 1, n: 1 } });
  assert.deepEqual(r.weak.sort(), ['x', 'y']);
  assert.equal(r.res[2].ok, false);
});

test('scoreExam: empty exam and all-unanswered exam do not divide by zero', () => {
  assert.equal(C.scoreExam([], x => x).pct, 0);
  const r = C.scoreExam([{ q: { t: 'a', a: 'A' }, opts: ['A'], ans: null }], it => it.t);
  assert.equal(r.pct, 0); assert.equal(r.grade, 'F');
});

test('scoreExam rounds percentages (2 of 3 = 67)', () => {
  const it = ok => ({ q: { t: 'a', a: 'A' }, opts: ['A', 'B'], ans: ok ? 0 : 1 });
  assert.equal(C.scoreExam([it(1), it(1), it(0)], q => q.t).pct, 67);
});

test('nextPractice avoids immediate repeats and handles tiny pools', () => {
  const pool = [{ id: 'a' }, { id: 'b' }];
  for (let i = 0; i < 50; i++) assert.equal(C.nextPractice(pool, 'a').id, 'b');
  assert.equal(C.nextPractice([{ id: 'only' }], 'only').id, 'only', 'single question may repeat');
  assert.equal(C.nextPractice([], 'x'), null);
  assert.ok(['a', 'b'].includes(C.nextPractice(pool, null).id));
});

test('nextPractice is a shuffle bag: first pass covers all, never back-to-back, nothing starved', () => {
  for (const n of [2, 3, 12, 40]) {
    const pool = Array.from({ length: n }, (_, i) => ({ id: 'q' + i }));
    const rng = seeded(11 + n), seq = [];
    let recent = [];
    for (let k = 0; k < n * 6; k++) {
      const q = C.nextPractice(pool, recent, rng);
      seq.push(q.id); recent = C.notePracticed(recent, q.id, pool);
    }
    for (let i = 1; i < seq.length; i++) assert.notEqual(seq[i], seq[i - 1], `n=${n}: back-to-back repeat`);
    assert.equal(new Set(seq.slice(0, n)).size, n, `n=${n}: first pass should cover every question once`);
    const lastAt = {};
    seq.forEach((id, i) => { if (id in lastAt) assert.ok(i - lastAt[id] <= 2 * n - 1, `n=${n}: ${id} waited ${i - lastAt[id]}`); lastAt[id] = i; });
    for (const q of pool) assert.ok(seq.filter(x => x === q.id).length >= 5, `n=${n}: ${q.id} under-asked`);
  }
});

test('nextPractice: bag survives a shrinking or changing pool and stale ids', () => {
  const pool = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  let recent = C.notePracticed(['zzz', 'a'], 'b', pool);
  assert.deepEqual(recent, ['a', 'b'], 'ids no longer in the pool are dropped');
  assert.equal(C.nextPractice(pool, recent).id, 'c');
  recent = C.notePracticed(recent, 'c', pool);
  assert.deepEqual(recent, ['c'], 'a full cycle resets but remembers the latest');
  assert.notEqual(C.nextPractice(pool, recent, () => 0).id, 'c');
  assert.equal(C.nextPractice(pool, undefined, () => 0).id, 'a');
  assert.deepEqual(C.notePracticed(undefined, 'a', pool), ['a']);
});

test('distinct4: correct first, 4 unique options, ignores blanks/duplicates, pads only when needed', () => {
  const o = C.distinct4('7', ['7', '8', ' 8 ', '', null, '9', '10', '11'], seeded(3));
  assert.equal(o.length, 4); assert.equal(o[0], '7');
  assert.equal(new Set(o.map(x => x.trim().toLowerCase())).size, 4);
  assert.ok(!o.includes(''));
  const tiny = C.distinct4('A', ['a', 'B'], seeded(1));
  assert.equal(tiny.length, 4); assert.equal(tiny[0], 'A'); assert.ok(tiny.includes('B'));
});

test('genEntries/genQ/genAll build fresh generated questions with stable slot ids', () => {
  const u = { id: 'x', gens: [['t1', r => ['Q ' + Math.floor(r() * 1000) + '?', ['a', 'b', 'c', 'd'], 'because so']], ['t2', () => ['Fixed q?', ['w', 'x', 'y', 'z'], 'explained']]] };
  assert.deepEqual(C.genEntries(u).map(e => [e.id, e.t, e.gen]), [['x-g0', 't1', 0], ['x-g1', 't2', 1]]);
  const a = C.genQ(u, 0, seeded(1)), b = C.genQ(u, 0, seeded(2));
  assert.equal(a.id, 'x-g0'); assert.equal(a.a, 'a'); assert.equal(a.t, 't1'); assert.ok(a.generated);
  assert.notEqual(a.iid, b.iid);
  assert.equal(C.genAll(u).length, 2);
  assert.deepEqual(C.genEntries({ id: 'y' }), []); assert.deepEqual(C.genAll({ id: 'y' }), []);
});

test('validateUnit runs generators and rejects bad ones', () => {
  const base = JSON.parse(JSON.stringify({ id: 'g', title: 'T', num: '1', date: '2026-09-01', color: '#123456', topics: { a: 'A', b: 'B' },
    lessons: [['a', 'l', 'h', 't'], ['a', 'l', 'h', 't'], ['b', 'l', 'h', 't']], cards: Array.from({ length: 10 }, (_, i) => ['c' + i, 'd']),
    questions: Array.from({ length: 20 }, (_, i) => [i % 2 ? 'a' : 'b', 'Question number ' + i + '?', ['w', 'x', 'y', 'z'], 'an explanation']) }));
  const ok = r => ['A good prompt?', ['1', '2', '3', '4'], 'a good explanation'];
  assert.deepEqual(C.validateUnit({ ...base, gens: [['a', ok]] }), []);
  const bad = (g, re) => assert.ok(C.validateUnit({ ...base, gens: [g] }).some(e => re.test(e)), re);
  bad(['nope', ok], /generator 0 must be/);
  bad(['a', 'not a function'], /generator 0 must be/);
  bad(['a', () => { throw new Error('boom'); }], /threw: boom/);
  bad(['a', () => ['A good prompt?', ['1', '1', '3', '4'], 'a good explanation']], /invalid question/);
  bad(['a', () => ['A good prompt?', ['1', '2', '3'], 'a good explanation']], /invalid question/);
  bad(['a', () => ['A good prompt?', ['1', '2', '3', 'option 1'], 'a good explanation']], /invalid question/);
  bad(['a', r => r() < 0.5 ? ['A good prompt?', ['1', '2', '3', '4'], 'a good explanation'] : ['short', ['1', '2', '3', '4'], 'x']], /invalid question/);
  assert.ok(C.validateUnit({ ...base, gens: 'x' }).some(e => /gens must be an array/.test(e)));
});

test('every real generator: 500 runs each, always valid, varied, and the answer is among the options once', () => {
  for (const u of COURSE.units) {
    assert.ok(u.gens.length >= 5, `${u.id} should have at least 5 question makers`);
    u.gens.forEach(([t, make], i) => {
      assert.ok(u.topics[t], `${u.id} gen ${i} topic`);
      const rng = seeded(100 + i), prompts = new Set();
      for (let k = 0; k < 500; k++) {
        const [q, o, e] = make(rng);
        assert.equal(o.length, 4, `${u.id} gen ${i}: ${q}`);
        assert.equal(new Set(o.map(x => String(x).trim().toLowerCase())).size, 4, `${u.id} gen ${i} duplicate options: ${q} ${o}`);
        assert.ok(o.every(x => String(x).trim() && !/^option \d$/.test(x) && !/undefined|NaN|null/.test(x)), `${u.id} gen ${i} bad option: ${o}`);
        assert.ok(!/undefined|NaN|null/.test(q + e), `${u.id} gen ${i} bad text: ${q} / ${e}`);
        prompts.add(q + '|' + o[0]);
      }
      assert.ok(prompts.size >= 4, `${u.id} gen ${i} only produced ${prompts.size} different questions`);
    });
  }
});

test('question bank size: at least 35 hand-written questions per unit and 150 overall', () => {
  let total = 0;
  for (const u of COURSE.units) { assert.ok(u.questions.length >= 35, `${u.id} has ${u.questions.length}`); total += u.questions.length; }
  assert.ok(total >= 150, `total ${total}`);
});

test('deck operations: got removes, again re-inserts 3 places down, both safe when empty', () => {
  assert.deepEqual(C.deckGot([1, 2, 3]), [2, 3]);
  assert.deepEqual(C.deckAgain([1, 2, 3, 4, 5]), [2, 3, 4, 1, 5]);
  assert.deepEqual(C.deckAgain([1, 2]), [2, 1]);
  assert.deepEqual(C.deckAgain([1]), [1]);
  assert.deepEqual(C.deckAgain([]), []);
  assert.deepEqual(C.deckGot([]), []);
  const d = [1, 2, 3]; C.deckAgain(d); assert.deepEqual(d, [1, 2, 3], 'does not mutate');
});

test('mastery: null for unpracticed topics, rounded percent otherwise, tolerates bad stats', () => {
  const m = C.mastery({ a: { c: 2, n: 3 } }, { a: 'A', b: 'B' });
  assert.deepEqual(m, [{ k: 'a', label: 'A', n: 3, pct: 67 }, { k: 'b', label: 'B', n: 0, pct: null }]);
  assert.equal(C.mastery(null, { a: 'A' })[0].pct, null);
});

test('parseRoute: valid routes, fallbacks, and junk', () => {
  const units = [{ id: 'cells', explore: {} }, { id: 'noex' }];
  assert.equal(C.parseRoute('', units, SEMS).view, 'home');
  assert.equal(C.parseRoute('#home', units, SEMS).view, 'home');
  assert.deepEqual(C.parseRoute('#u-cells-practice', units, SEMS), { view: 'unit', unit: units[0], tab: 'practice' });
  assert.equal(C.parseRoute('#u-noex-explore', units, SEMS).tab, 'learn', 'explore without explore content falls back to learn');
  assert.equal(C.parseRoute('#u-cells-bogus', units, SEMS).tab, 'learn', 'unknown tab on a real unit goes to learn');
  assert.equal(C.parseRoute('#u-nothere-learn', units, SEMS).view, 'home');
  assert.equal(C.parseRoute('#final-s2', units, SEMS).sem.id, 's2');
  assert.equal(C.parseRoute('#final-s9', units, SEMS).view, 'home');
  for (const junk of ['#<script>', '#u--learn', '#final-', '#U-CELLS-LEARN', '#u-cells-learn-extra', '#%20', null, undefined, 42])
    assert.equal(C.parseRoute(junk, units, SEMS).view, 'home', String(junk));
});

test('daysUntil counts whole local days', () => {
  const from = new Date(2026, 10, 28, 23, 59);
  assert.equal(C.daysUntil('2026-11-28', from), 0);
  assert.equal(C.daysUntil('2026-11-29', from), 1);
  assert.equal(C.daysUntil('2026-12-16', from), 18);
  assert.equal(C.daysUntil('2026-11-01', from), -27);
  assert.equal(C.daysUntil('2027-03-15', new Date(2027, 2, 13, 12)), 2, 'across a daylight-saving change');
});

test('makeStore: round trips, survives throwing storage, corrupt JSON, and quota errors', () => {
  const mem = {};
  const good = C.makeStore(() => ({ getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } }));
  good.set('a', { x: 1 }); assert.deepEqual(good.get('a'), { x: 1 }); assert.equal(mem.geoh_a, '{"x":1}');
  assert.equal(good.get('missing', 'dflt'), 'dflt');
  mem.geoh_bad = '{not json'; assert.equal(good.get('bad', 5), 5);
  const blocked = C.makeStore(() => { throw new Error('SecurityError'); });
  blocked.set('k', [1, 2]); assert.deepEqual(blocked.get('k', null), [1, 2], 'falls back to memory');
  const full = C.makeStore(() => ({ getItem: () => { throw new Error('x'); }, setItem: () => { throw new Error('QuotaExceeded'); } }));
  assert.doesNotThrow(() => full.set('k', 1));
  assert.equal(full.get('k', 'd'), 'd');
});

test('validateUnit catches broken content', () => {
  const ok = { id: 'u', num: '1', title: 'T', date: '2026-01-01', color: '#123456', topics: { a: 'A', b: 'B' },
    lessons: [['a', 't', 'h', 'tip'], ['b', 't', 'h', 'tip'], ['a', 't', 'h', 'tip']],
    cards: Array.from({ length: 10 }, (_, i) => ['term' + i, 'def']),
    questions: Array.from({ length: 20 }, (_, i) => [i % 2 ? 'a' : 'b', 'Question number ' + i + '?', ['w', 'x', 'y', 'z'], 'Explanation here']) };
  assert.deepEqual(C.validateUnit(ok), []);
  const bad = JSON.parse(JSON.stringify(ok));
  bad.questions[0][2] = ['same', 'same', 'x', 'y'];
  bad.questions[1][0] = 'nope';
  bad.questions[2][2] = ['a', 'b', 'c'];
  bad.questions[3][2] = ['a', 'b', 'c', 'All of the above'];
  bad.questions[4][1] = bad.questions[5][1];
  bad.color = 'green';
  bad.cards[1][0] = 'term0';
  const errs = C.validateUnit(bad).join('\n');
  for (const frag of ['duplicate options', 'not in topics', 'exactly 4 options', 'position-dependent', 'is a duplicate', 'color', 'duplicated'])
    assert.match(errs, new RegExp(frag), frag);
  assert.ok(C.validateUnit({ ...ok, parts: { x: ['X', 'x'] }, hero: '<svg></svg>' }).some(e => /missing from hero/.test(e)));
});

test('validateCourse catches overlapping semesters and duplicate unit ids', () => {
  const errs = C.validateCourse({ semesters: [{ id: 'a', start: '2026-01-01', cutoff: '2026-06-01', final: '2026-06-05' }, { id: 'b', start: '2026-05-01', cutoff: '2026-12-01', final: '2026-11-01' }], units: [] });
  assert.ok(errs.some(e => /overlaps/.test(e)));
  assert.ok(errs.some(e => /start <= cutoff <= final/.test(e)));
});

/* ---------- real course content ---------- */
const COURSE = loadCourse();

test('every unit file loads and registers exactly one unit', () => {
  assert.equal(COURSE.units.length, COURSE.unitFiles.length);
});

test('real course content passes validation', () => {
  assert.deepEqual(C.validateCourse(COURSE), []);
});

test('expected units, numbering, order and semester placement', () => {
  const s1 = C.unitsIn(COURSE.semesters[0], COURSE.units, COURSE.semesters).map(u => u.num);
  assert.deepEqual([...s1], ['1', '2', '3', '4']);
  const titles = Object.fromEntries(COURSE.units.map(u => [u.num, u.title]));
  assert.match(titles['1'], /logic.*sequences/i);
  assert.match(titles['2'], /parallel lines/i);
  assert.match(titles['3'], /transformations/i);
  assert.match(titles['4'], /triangles.*congruence/i);
  assert.equal(C.unitsIn(COURSE.semesters[1], COURSE.units, COURSE.semesters).length, 0);
});

test('unit colors are distinct', () => {
  const colors = COURSE.units.map(u => u.color.toLowerCase());
  assert.equal(new Set(colors).size, colors.length);
});

test('question figures are well-formed SVG with no undefined or NaN', () => {
  for (const u of COURSE.units) {
    for (const q of u.questions) if (q[4] !== undefined) {
      assert.match(q[4], /^<svg[\s\S]*<\/svg>$/, `${u.id}: ${q[1]}`);
      assert.doesNotMatch(q[4], /undefined|NaN/, `${u.id}: ${q[1]}`);
    }
    for (let i = 0; i < (u.gens || []).length; i++) for (let k = 0; k < 60; k++) {
      const g = C.genQ(u, i, seeded(k * 31 + i + 7));
      if (g.fig) assert.doesNotMatch(g.fig, /undefined|NaN/, `${u.id} gen ${i}`);
      assert.doesNotMatch(g.q + g.o.join('|') + g.e, /undefined|NaN|Infinity/, `${u.id} gen ${i}: ${g.q}`);
    }
    for (const l of u.lessons) assert.doesNotMatch(l[2], /undefined|NaN/, `${u.id} lesson ${l[1]}`);
  }
});

test('each unit has enough questions per topic for a balanced unit test', () => {
  for (const u of COURSE.units) {
    const counts = {};
    u.questions.forEach(q => { counts[q[0]] = (counts[q[0]] || 0) + 1; });
    for (const [t, n] of Object.entries(counts)) assert.ok(n >= 3, `${u.id}/${t} has only ${n} questions`);
    const pick = C.pickExam(C.buildQs(u), 25, q => q.t, seeded(5));
    assert.equal(pick.length, Math.min(25, u.questions.length));
    assert.equal(new Set(pick.map(q => q.t)).size, Object.keys(u.topics).length, `${u.id} unit test covers every topic`);
  }
});

test('fall final draws from every fall unit', () => {
  const us = C.unitsIn(COURSE.semesters[0], COURSE.units, COURSE.semesters);
  const pool = us.flatMap(u => C.buildQs(u));
  const pick = C.pickExam(pool, 50, q => q.unit, seeded(11));
  assert.equal(pick.length, 50);
  assert.equal(new Set(pick.map(q => q.unit)).size, us.length);
  const per = pick.reduce((m, q) => ((m[q.unit] = (m[q.unit] || 0) + 1), m), {});
  assert.ok(Math.max(...Object.values(per)) - Math.min(...Object.values(per)) <= 1, 'evenly spread');
});

test('no question repeats across units and no answer is longer than all others by a giveaway margin', () => {
  const seen = new Map();
  let giveaways = [];
  for (const u of COURSE.units) for (const [, q, o] of u.questions) {
    const k = q.toLowerCase().trim();
    assert.ok(!seen.has(k), `"${q}" appears in ${seen.get(k)} and ${u.id}`);
    seen.set(k, u.id);
    const L = o.map(s => s.length), others = Math.max(...L.slice(1));
    if (L[0] > others * 2.2 && L[0] > 40) giveaways.push(`${u.id}: ${q}`);
  }
  assert.ok(giveaways.length <= 6, 'too many questions where the correct answer is much longer than the others:\n' + giveaways.join('\n'));
});

test('the correct answer is not always the longest option (students cannot game it)', () => {
  let longest = 0, total = 0;
  for (const u of COURSE.units) for (const [, , o] of u.questions) { total++; if (o[0].length > Math.max(...o.slice(1).map(s => s.length))) longest++; }
  assert.ok(longest / total < 0.5, `correct answer is strictly the longest in ${longest}/${total} questions`);
});

test('hero diagrams and explore HTML are well-formed enough to render', () => {
  for (const u of COURSE.units) {
    if (u.hero) {
      assert.match(u.hero, /^<svg[\s\S]*<\/svg>$/);
      assert.equal((u.hero.match(/<g\b/g) || []).length, (u.hero.match(/<\/g>/g) || []).length, `${u.id} hero <g> balance`);
      assert.doesNotMatch(u.hero, /undefined|NaN/, `${u.id} hero has undefined/NaN`);
    }
    if (u.explore) {
      for (const tag of ['div', 'svg', 'select', 'label']) {
        const open = (u.explore.html.match(new RegExp(`<${tag}\\b`, 'g')) || []).length;
        const close = (u.explore.html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
        assert.equal(open, close, `${u.id} explore <${tag}> balance`);
      }
    }
  }
});

test('every lesson has a worked example and two well-formed quick checks', () => {
  for (const u of COURSE.units) {
    for (const [k] of u.lessons) {
      const t = u.teach && u.teach[k];
      assert.ok(t, `${u.id}: lesson ${k} has no teach entry`);
      assert.ok(Array.isArray(t.ex) && t.ex.length === 4 && t.ex[2].length >= 3, `${u.id}/${k}: worked example shape`);
      assert.equal(t.check.length, 2, `${u.id}/${k}: two checks`);
      for (const [q, o, e] of t.check) {
        assert.equal(o.length, 4, `${u.id}/${k}: ${q}`);
        assert.equal(new Set(o).size, 4, `${u.id}/${k}: duplicate options in ${q}`);
        assert.ok(q && e, `${u.id}/${k}: empty text`);
      }
    }
    for (const k of Object.keys(u.teach || {})) assert.ok(u.lessons.some(l => l[0] === k), `${u.id}: teach entry ${k} has no lesson`);
  }
});
