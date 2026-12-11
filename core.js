/* GeoH core: pure logic with no DOM access, shared by the browser app and the Node test suite. */
(function (root) {
  'use strict';

  const GRADES = [[90, 'A'], [80, 'B'], [70, 'C'], [60, 'D'], [0, 'F']];
  const TABS = ['learn', 'explore', 'cards', 'practice', 'write', 'test'];

  /* Fisher-Yates on a copy. rng is injectable so tests are deterministic. */
  function shuffle(arr, rng = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* A unit belongs to the semester whose start..cutoff (inclusive) contains its date.
     Dates outside every range fall to the nearest semester: before the first -> first, after the last -> last,
     in a gap between semesters -> the next semester. */
  function semOf(unit, semesters) {
    if (!semesters.length) return null;
    const d = unit.date;
    const hit = semesters.find(s => d >= s.start && d <= s.cutoff);
    if (hit) return hit;
    if (d < semesters[0].start) return semesters[0];
    return semesters.find(s => d < s.start) || semesters[semesters.length - 1];
  }

  function unitsIn(sem, units, semesters) {
    return units.filter(u => semOf(u, semesters) === sem)
      .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  }

  /* Turn a unit's raw question rows [topic, prompt, options, explanation] into objects.
     The first option is always the correct answer in the source data; it is shuffled at display time. */
  function buildQs(unit) {
    return (unit.questions || []).map(([t, q, o, e, fig, flag], i) => ({ id: unit.id + '-' + i, unit: unit.id, t, q, o, a: o[0], e, fig, flag }));
  }

  /* Pick n questions, rotating across buckets (topics or units) so every bucket is represented.
     Never returns duplicates; returns everything (shuffled) if the pool is smaller than n. */
  function pickExam(pool, n, bucket, rng = Math.random) {
    const want = Math.max(0, Math.min(n, pool.length));
    const by = new Map();
    for (const q of shuffle(pool, rng)) {
      const k = bucket(q);
      if (!by.has(k)) by.set(k, []);
      by.get(k).push(q);
    }
    const keys = shuffle([...by.keys()], rng);
    const out = [];
    while (out.length < want) {
      let progressed = false;
      for (const k of keys) {
        if (out.length >= want) break;
        const list = by.get(k);
        if (list.length) { out.push(list.pop()); progressed = true; }
      }
      if (!progressed) break;
    }
    return shuffle(out, rng);
  }

  function gradeOf(pct) {
    for (const [min, g] of GRADES) if (pct >= min) return g;
    return 'F';
  }

  /* items: [{q, opts, ans}] where ans is the chosen index or null. */
  function scoreExam(items, bucket) {
    const res = items.map(x => ({ ...x, ok: x.ans !== null && x.ans !== undefined && x.opts[x.ans] === x.q.a }));
    const correct = res.filter(r => r.ok).length;
    const total = res.length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const by = {};
    for (const r of res) {
      const k = bucket(r.q);
      by[k] = by[k] || { c: 0, n: 0 };
      by[k].n++;
      if (r.ok) by[k].c++;
    }
    const weak = Object.keys(by).filter(k => by[k].c / by[k].n < 0.7);
    return { res, correct, total, pct, grade: gradeOf(pct), by, weak };
  }

  /* Choose a practice question. `recent` is a list of ids already seen (most recent last), or a single id.
     Unseen questions come first, so the whole pool is used before anything repeats ("shuffle bag").
     When everything has been seen, anything except the most recent one is allowed. */
  function nextPractice(pool, recent, rng = Math.random) {
    if (!pool.length) return null;
    if (pool.length === 1) return pool[0];
    const seen = Array.isArray(recent) ? recent : recent == null ? [] : [recent];
    const last = seen[seen.length - 1];
    const set = new Set(seen);
    let options = pool.filter(q => !set.has(q.id));
    if (!options.length) options = pool.filter(q => q.id !== last);
    return options[Math.floor(rng() * options.length)];
  }

  /* Record a seen id; once every id in the pool has been seen, start a new cycle that remembers only the latest. */
  function notePracticed(recent, id, pool) {
    const ids = new Set(pool.map(q => q.id));
    const next = (recent || []).filter(x => x !== id && ids.has(x)).concat(id);
    return next.length >= ids.size ? [id] : next;
  }

  /* Four distinct options: the correct one first, then three different distractors drawn from `pool`.
     Pads with numbered fillers only if the pool is too small (generators should never rely on that). */
  function distinct4(correct, pool, rng = Math.random) {
    const key = v => String(v).trim().toLowerCase();
    const seen = new Set([key(correct)]);
    const out = [String(correct)];
    for (const p of shuffle(pool, rng)) {
      if (out.length === 4) break;
      if (p === null || p === undefined || String(p).trim() === '' || seen.has(key(p))) continue;
      seen.add(key(p)); out.push(String(p));
    }
    for (let i = 1; out.length < 4; i++) if (!seen.has(key('option ' + i))) { seen.add(key('option ' + i)); out.push('option ' + i); }
    return out;
  }

  /* Generators are [topic, make(rng) -> [prompt, options(first correct), explanation]].
     genEntries gives one practice "slot" per generator; genQ makes a fresh question from one. */
  function genEntries(unit) {
    return (unit.gens || []).map(([t], i) => ({ id: unit.id + '-g' + i, unit: unit.id, t, gen: i }));
  }
  let genCount = 0;
  function genQ(unit, i, rng = Math.random) {
    const [t, make] = unit.gens[i];
    const [q, o, e, fig] = make(rng);
    return { id: unit.id + '-g' + i, iid: unit.id + '-g' + i + '-' + (++genCount), unit: unit.id, t, q, o, a: o[0], e, fig, generated: true };
  }
  /* One fresh question from every generator, for unit tests and finals. */
  function genAll(unit, rng = Math.random) {
    return (unit.gens || []).map((_, i) => genQ(unit, i, rng));
  }

  /* Flashcard deck operations return new arrays. "Again" puts the card back 3 places down (or at the end). */
  const deckGot = deck => deck.slice(1);
  function deckAgain(deck) {
    if (!deck.length) return deck;
    const [c, ...rest] = deck;
    rest.splice(Math.min(3, rest.length), 0, c);
    return rest;
  }

  /* Percent correct per topic from stored practice stats {topic: {c, n}}. */
  function mastery(stats, topics) {
    return Object.keys(topics).map(k => {
      const s = (stats && stats[k]) || { c: 0, n: 0 };
      return { k, label: topics[k], n: s.n, pct: s.n ? Math.round((s.c / s.n) * 100) : null };
    });
  }

  /* Routes are plain #names: #home, #u-<unitId>-<tab>, #final-<semId>. Anything else goes home. */
  function parseRoute(hash, units, semesters) {
    const h = String(hash || '').replace(/^#/, '');
    let m = h.match(/^u-([a-z0-9]+)-([a-z]+)$/);
    if (m) {
      const unit = units.find(u => u.id === m[1]);
      if (unit && TABS.includes(m[2])) {
        const tab = m[2] === 'explore' && !unit.explore ? 'learn' : m[2];
        return { view: 'unit', unit, tab };
      }
      if (unit) return { view: 'unit', unit, tab: 'learn' };
    }
    m = h.match(/^final-([a-z0-9]+)$/);
    if (m) {
      const sem = semesters.find(s => s.id === m[1]);
      if (sem) return { view: 'final', sem };
    }
    return { view: 'home' };
  }

  /* Whole days from local date `from` (a Date) to ISO date string `to`. */
  function daysUntil(to, from = new Date()) {
    const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    const [y, mo, d] = to.split('-').map(Number);
    const b = new Date(y, mo - 1, d);
    return Math.round((b - a) / 864e5);
  }

  /* Storage wrapper that never throws (private mode, blocked storage, quota, corrupt JSON). */
  function makeStore(getStorage, prefix = 'geoh_') {
    const mem = {};
    const s = () => { try { return getStorage(); } catch (e) { return null; } };
    return {
      get(k, d) {
        try {
          const st = s();
          const v = st ? st.getItem(prefix + k) : mem[k];
          if (v === null || v === undefined) return d;
          return JSON.parse(v);
        } catch (e) { return d; }
      },
      set(k, v) {
        const txt = JSON.stringify(v);
        mem[k] = txt;
        try { const st = s(); if (st) st.setItem(prefix + k, txt); } catch (e) { /* keep in memory */ }
      }
    };
  }

  /* Content checks used by the test suite and logged in the browser console. Returns a list of problems. */
  function validateUnit(u) {
    const errs = [];
    const need = (c, msg) => { if (!c) errs.push(`${u && u.id}: ${msg}`); };
    need(u && /^[a-z0-9]+$/.test(u.id || ''), 'id must be lowercase letters/digits');
    if (!u) return errs;
    need(typeof u.title === 'string' && u.title.trim(), 'missing title');
    need(typeof u.num === 'string' && u.num.trim(), 'missing unit number label');
    need(/^\d{4}-\d{2}-\d{2}$/.test(u.date || ''), 'date must be YYYY-MM-DD');
    need(/^#[0-9a-f]{6}$/i.test(u.color || ''), 'color must be #rrggbb');
    need(u.topics && Object.keys(u.topics).length >= 2, 'needs at least 2 topics');
    need(Array.isArray(u.lessons) && u.lessons.length >= 3, 'needs at least 3 lessons');
    need(Array.isArray(u.cards) && u.cards.length >= 10, 'needs at least 10 flashcards');
    need(Array.isArray(u.questions) && u.questions.length >= 20, 'needs at least 20 questions');
    const topics = u.topics || {};
    (u.lessons || []).forEach((l, i) => {
      need(Array.isArray(l) && l.length === 4, `lesson ${i} must be [topic,title,html,tip]`);
      need(topics[l[0]], `lesson ${i} topic "${l[0]}" not in topics`);
    });
    const used = new Set();
    const seenQ = new Set();
    (u.questions || []).forEach((q, i) => {
      const [t, text, opts, ex] = q;
      need(topics[t], `question ${i} topic "${t}" not in topics`);
      used.add(t);
      need(typeof text === 'string' && text.length > 8, `question ${i} prompt too short`);
      need(Array.isArray(opts) && opts.length === 4, `question ${i} needs exactly 4 options`);
      need(Array.isArray(opts) && new Set(opts.map(o => String(o).trim().toLowerCase())).size === opts.length, `question ${i} has duplicate options`);
      need(Array.isArray(opts) && opts.every(o => String(o).trim()), `question ${i} has an empty option`);
      need(typeof ex === 'string' && ex.length > 8, `question ${i} needs an explanation`);
      const key = String(text).trim().toLowerCase();
      need(!seenQ.has(key), `question ${i} is a duplicate`);
      seenQ.add(key);
      need(!/all of the above|none of the above|both a and b/i.test((opts || []).join('|')), `question ${i} uses position-dependent option (options are shuffled)`);
    });
    Object.keys(topics).forEach(k => need(used.has(k), `topic "${k}" has no questions`));
    const seenC = new Set();
    (u.cards || []).forEach((c, i) => {
      need(Array.isArray(c) && c.length === 2 && c[0] && c[1], `card ${i} must be [term, definition]`);
      const k = String(c[0]).toLowerCase();
      need(!seenC.has(k), `card ${i} "${c[0]}" duplicated`);
      seenC.add(k);
    });
    if (u.parts) {
      need(u.hero && typeof u.hero === 'string', 'parts given without hero diagram');
      Object.keys(u.parts).forEach(k => {
        need(u.hero && u.hero.includes(`data-p="${k}"`), `part "${k}" missing from hero diagram`);
        need(Array.isArray(u.parts[k]) && u.parts[k].length === 2, `part "${k}" must be [title, text]`);
      });
      need(!u.defaultPart || u.parts[u.defaultPart], 'defaultPart not in parts');
    }
    if (u.gens !== undefined) {
      need(Array.isArray(u.gens), 'gens must be an array');
      (Array.isArray(u.gens) ? u.gens : []).forEach((g, i) => {
        need(Array.isArray(g) && topics[g[0]] && typeof g[1] === 'function', `generator ${i} must be [topic, function]`);
        if (!Array.isArray(g) || typeof g[1] !== 'function') return;
        /* run each generator many times with different seeds; every output must be a valid question */
        let s = 1000 + i * 7919;
        const rng = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
        for (let k = 0; k < 40; k++) {
          let out;
          try { out = g[1](rng); } catch (e) { need(false, `generator ${i} threw: ${e.message}`); break; }
          const [text, opts, ex] = out || [];
          const bad = !(typeof text === 'string' && text.length > 8) || !(typeof ex === 'string' && ex.length > 8) ||
            !Array.isArray(opts) || opts.length !== 4 || opts.some(o => !String(o).trim()) ||
            new Set(opts.map(o => String(o).trim().toLowerCase())).size !== 4 || opts.some(o => /^option \d$/.test(o));
          if (bad) { need(false, `generator ${i} made an invalid question: ${JSON.stringify(out)}`); break; }
        }
      });
    }
    if (u.explore) need(typeof u.explore.html === 'string' && typeof u.explore.init === 'function', 'explore needs html and init()');
    return errs;
  }

  function validateCourse(c) {
    const errs = [];
    const ids = new Set();
    (c.semesters || []).forEach((s, i) => {
      if (!/^[a-z0-9]+$/.test(s.id)) errs.push(`semester ${i} bad id`);
      if (!(s.start <= s.cutoff && s.cutoff <= s.final)) errs.push(`semester ${s.id}: need start <= cutoff <= final`);
      if (i && c.semesters[i - 1].cutoff >= s.start) errs.push(`semester ${s.id} overlaps the previous one`);
    });
    (c.units || []).forEach(u => {
      if (ids.has(u.id)) errs.push(`duplicate unit id ${u.id}`);
      ids.add(u.id);
      errs.push(...validateUnit(u));
    });
    return errs;
  }


  /* ---------- proofs ----------
     A proof is {id, title, given, prove, fig?, steps: [[statement, reason], ...]}.
     Reasons in the same group can stand in for each other (teachers accept either), so distractors and
     planted errors always come from a DIFFERENT group. Any reason not listed is its own group. */
  const REASON_GROUPS = [
    ['Substitution Property', 'Transitive Property', 'Transitive Property of Congruence', 'Symmetric Property', 'Addition Property of Equality', 'Subtraction Property of Equality', 'Division Property of Equality', 'Multiplication Property of Equality', 'Algebra (combine like terms and solve)', 'Commutative Property of Addition', 'Definition of congruent segments', 'Definition of congruent angles'],
    ['Linear Pair Postulate', 'Definition of supplementary angles', 'Definition of a linear pair', 'Congruent Supplements Theorem'],
    ['Angle Addition Postulate', 'Definition of a straight angle'],
    ['Definition of perpendicular lines', 'Definition of a right triangle', 'Definition of right angles']
  ];
  const REASONS = [
    'Given', 'Reflexive Property of Congruence', 'Segment Addition Postulate', 'Definition of midpoint', 'Definition of angle bisector',
    'Vertical Angles Theorem', 'Corresponding Angles Postulate', 'Converse of the Corresponding Angles Postulate',
    'Alternate Interior Angles Theorem', 'Converse of the Alternate Interior Angles Theorem', 'Alternate Exterior Angles Theorem',
    'Same-Side Interior Angles Theorem', 'Converse of the Same-Side Interior Angles Theorem', 'Triangle Angle Sum Theorem', 'Exterior Angle Theorem',
    'Base Angles Theorem', 'Converse of the Base Angles Theorem', 'Definition of isosceles triangle',
    'SSS', 'SAS', 'ASA', 'AAS', 'HL', 'CPCTC'
  ].concat(...REASON_GROUPS);
  /* the most tempting wrong reason for each reason (the theorem/converse mix-up and the shortcut mix-ups) */
  const CONFUSE = {
    'Corresponding Angles Postulate': 'Converse of the Corresponding Angles Postulate', 'Converse of the Corresponding Angles Postulate': 'Corresponding Angles Postulate',
    'Alternate Interior Angles Theorem': 'Converse of the Alternate Interior Angles Theorem', 'Converse of the Alternate Interior Angles Theorem': 'Alternate Interior Angles Theorem',
    'Same-Side Interior Angles Theorem': 'Converse of the Same-Side Interior Angles Theorem', 'Converse of the Same-Side Interior Angles Theorem': 'Same-Side Interior Angles Theorem',
    'Base Angles Theorem': 'Converse of the Base Angles Theorem', 'Converse of the Base Angles Theorem': 'Base Angles Theorem',
    'SSS': 'SAS', 'SAS': 'ASA', 'ASA': 'AAS', 'AAS': 'ASA', 'HL': 'SAS', 'CPCTC': 'Reflexive Property of Congruence',
    'Definition of midpoint': 'Segment Addition Postulate', 'Segment Addition Postulate': 'Definition of midpoint',
    'Definition of angle bisector': 'Angle Addition Postulate', 'Angle Addition Postulate': 'Definition of angle bisector',
    'Vertical Angles Theorem': 'Alternate Interior Angles Theorem', 'Reflexive Property of Congruence': 'Vertical Angles Theorem',
    'Linear Pair Postulate': 'Vertical Angles Theorem', 'Definition of a linear pair': 'Vertical Angles Theorem', 'Congruent Supplements Theorem': 'Vertical Angles Theorem'
  };
  const groupOf = r => { const i = REASON_GROUPS.findIndex(g => g.includes(r)); return i < 0 ? 'r:' + r : 'g' + i; };
  const sameGroup = (a, b) => groupOf(a) === groupOf(b);
  function wrongReasons(right, n, rng, avoid = ['Exterior Angle Theorem']) {
    const out = [];
    const first = CONFUSE[right];
    if (first && !sameGroup(first, right)) out.push(first);
    for (const r of shuffle(REASONS, rng)) {
      if (out.length >= n) break;
      if (!sameGroup(r, right) && !out.includes(r) && !avoid.includes(r) && r !== 'Given') out.push(r);
    }
    return out.slice(0, n);
  }
  const escH = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* proof table HTML; `show` = how many steps to show, `blank` = step index whose reason is "?", `swap` = {i, reason} */
  function proofHTML(p, o = {}) {
    const n = o.show === undefined ? p.steps.length : o.show;
    const rows = p.steps.slice(0, n).map(([st, rs], i) => `<tr><td>${i + 1}</td><td>${escH(st)}</td><td>${i === o.blank ? '<b>?</b>' : escH(o.swap && o.swap.i === i ? o.swap.reason : rs)}</td></tr>`).join('');
    const more = n < p.steps.length ? `<tr class="next"><td>${n + 1}</td><td><b>?</b></td><td><b>?</b></td></tr>` : '';
    return `<div class="proofbox"><p><b>Given:</b> ${escH(p.given)}<br><b>Prove:</b> ${escH(p.prove)}</p>${p.fig || ''}<table class="proof"><thead><tr><th>#</th><th>Statement</th><th>Reason</th></tr></thead><tbody>${rows}${more}</tbody></table></div>`;
  }
  /* three kinds of multiple-choice question per proof bank: what's the next step, what's the missing reason, what's wrong */
  function proofGens(proofs, topic) {
    const pick = (a, rng) => a[Math.floor(rng() * a.length)];
    return [
      [topic, rng => {
        const p = pick(proofs, rng), k = 1 + Math.floor(rng() * (p.steps.length - 1)), [st, rs] = p.steps[k];
        const bad = wrongReasons(rs, 3, rng);
        const opts = [`${st}: ${rs}`, `${st}: ${bad[0]}`, `${st}: ${bad[1]}`];
        const last = p.steps[p.steps.length - 1];
        opts.push(k < p.steps.length - 1 && last[0] !== st ? `${last[0]}: ${last[1]}` : `${st}: ${bad[2]}`);
        return [`${p.title}: what is the next step (statement and reason)?`, opts,
          `Step ${k + 1} is "${st}". Reason: ${rs}.${k < p.steps.length - 1 ? ' Jumping straight to the Prove statement skips steps it depends on.' : ''}`, proofHTML(p, { show: k })];
      }],
      [topic, rng => {
        const p = pick(proofs, rng), cand = p.steps.map((s, i) => i).filter(i => p.steps[i][1] !== 'Given'), k = pick(cand, rng), [st, rs] = p.steps[k];
        return [`${p.title}: which reason belongs in step ${k + 1}?`, [rs, ...wrongReasons(rs, 3, rng)], `"${st}" is justified by: ${rs}.`, proofHTML(p, { blank: k })];
      }],
      [topic, rng => {
        const p = pick(proofs, rng), cand = p.steps.map((s, i) => i).filter(i => p.steps[i][1] !== 'Given'), k = pick(cand, rng), [st, rs] = p.steps[k];
        const wrong = wrongReasons(rs, 1, rng)[0];
        const others = shuffle(cand.filter(i => i !== k), rng).slice(0, 2);
        const opts = [`Step ${k + 1}: the reason should not be "${wrong}"`, ...others.map(i => `Step ${i + 1}: the reason should not be "${p.steps[i][1]}"`), 'There is no error; the proof is correct', 'Step 1: those facts are not given', 'The last statement does not match the Prove statement'].slice(0, 4);
        return [`${p.title}: one reason in this proof is wrong. Where is the error?`, opts,
          `Step ${k + 1} says "${st}". The correct reason is "${rs}", not "${wrong}".`, proofHTML(p, { swap: { i: k, reason: wrong } })];
      }]
    ];
  }

  /* ---------- free-response checking ---------- */
  const FRAC = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅙': '1/6', '⅛': '1/8' };
  const norm = s => String(s).replace(/[½⅓⅔¼¾⅕⅙⅛]/g, c => FRAC[c]).replace(/[−–]/g, '-').replace(/,(?=\d{3}\b)/g, '');
  /* numbers in a string, with a/b fractions, ±k expanded to k and -k */
  function numsIn(s) {
    const t = norm(s), out = [];
    const re = /(±)?(-)?\s*(\d+(?:\.\d+)?|\.\d+)(?:\s*\/\s*(\d+(?:\.\d+)?))?/g;
    let m;
    while ((m = re.exec(t))) {
      let v = parseFloat(m[3]) / (m[4] ? parseFloat(m[4]) : 1);
      if (m[2]) v = -v;
      if (m[1]) out.push(v, -v); else out.push(v);
    }
    return out;
  }
  /* Is this correct answer something a student can type (numbers, points, a few labels)? */
  function typeable(ans) {
    const t = norm(ans).replace(/\b(only|or|and|cm|km|units?|x|y|r|a|b|d)\b/g, '').replace(/[\d\s.,()°=±\/<>≤+-]/g, '');
    return t === '' && /\d/.test(ans) && String(ans).length <= 32 && !(/\bx\b/.test(ans) && /\by\b/.test(ans));
  }
  function checkAnswer(user, ans) {
    const u = numsIn(user), a = numsIn(ans);
    if (!a.length || u.length !== a.length) return false;
    const ordered = /[(<]/.test(ans);
    const U = ordered ? u : [...u].sort((p, q) => p - q), A = ordered ? a : [...a].sort((p, q) => p - q);
    return A.every((v, i) => Math.abs(v - U[i]) <= Math.max(0.011, Math.abs(v) * 1e-4));
  }

  /* attach a "check with your teacher" note to the hand-written question whose prompt starts with `start` */
  function flagQ(questions, start, note) {
    const row = questions.find(r => r[1].startsWith(start));
    if (!row) throw new Error('flagQ: no question starts with ' + start);
    row[5] = note;
  }
  const api = { flagQ, TABS, REASONS, REASON_GROUPS, sameGroup, proofHTML, proofGens, typeable, checkAnswer, numsIn, shuffle, semOf, unitsIn, buildQs, pickExam, gradeOf, scoreExam, nextPractice, notePracticed, distinct4, genEntries, genQ, genAll, deckGot, deckAgain, mastery, parseRoute, daysUntil, makeStore, validateUnit, validateCourse };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GEOH_CORE = api;
})(typeof window !== 'undefined' ? window : globalThis);
