/* GeoH app: renders views using GEOH (course + units) and GEOH_CORE (pure logic). */
{
const C = window.GEOH_CORE, B = window.GEOH;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = C.makeStore(() => window.localStorage);
const main = $('#app'), tabs = $('#tabs');
const figOf = q => (q && q.fig ? `<div class="qfig">${q.fig}</div>` : '') + (q && q.flag ? `<p class="qflag">⚑ <b>Check with your teacher:</b> ${esc(q.flag)}</p>` : '');
const flagBox = (list, title) => list && list.length ? `<div class="flagbox"><h3>⚑ ${title}</h3><ul>${list.map(f => `<li>${f}</li>`).join('')}</ul></div>` : '';
const fmt = d => { const [y, m, dd] = d.split('-').map(Number); return new Date(y, m - 1, dd).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const semOf = u => C.semOf(u, B.semesters);
const unitsIn = s => C.unitsIn(s, B.units, B.semesters);
let cleanup = null, ex = null, tick = null;

const setAccent = color => { document.documentElement.style.setProperty('--acc', color || 'var(--brand)'); };
const best = key => { const h = store.get('hist_' + key, []); return Array.isArray(h) && h.length ? Math.max(...h.map(x => x.p)) : null; };
const pstats = u => store.get('pstats_' + u.id, {}) || {};
const unitMastery = u => { const m = C.mastery(pstats(u), u.topics).filter(x => x.pct !== null); return m.length ? Math.round(m.reduce((a, x) => a + x.pct, 0) / m.length) : null; };
const bar = (pct, low) => `<div class="bar" role="img" aria-label="${pct ?? 0}%"><i style="width:${pct ?? 0}%;${low ? 'background:var(--bad)' : ''}"></i></div>`;

/* ---------- HOME ---------- */
function home() {
  setAccent(null);
  tabs.innerHTML = `<a href="#home" class="on">Units</a>` + B.semesters.map(s => `<a href="#final-${s.id}">${esc(s.short)} final</a>`).join('');
  const last = B.units.find(u => u.id === store.get('lastUnit', null));
  main.innerHTML = `<div class="wrap">${last ? `<a class="resume" href="#u-${last.id}-learn" style="--acc:${last.color}"><span class="num">${esc(last.num)}</span><span><span class="muted">Pick up where you left off</span><b>${esc(last.title)}</b></span><span class="go">→</span></a>` : ''}
  ${B.semesters.map(s => {
    const us = unitsIn(s), d = C.daysUntil(s.final), qn = us.reduce((a, u) => a + u.qs.length, 0), gn = us.reduce((a, u) => a + u.gq.length, 0), bf = best('final_' + s.id);
    return `<section class="sem" aria-labelledby="h-${s.id}"><div class="semhead"><h2 id="h-${s.id}">${esc(s.name)}</h2>
    <p class="muted">Final exam <b>${fmt(s.final)}</b>${d > 1 ? ` · ${d} days away` : d === 1 ? ' · tomorrow' : d === 0 ? ' · today' : ' · done'} · units through ${fmt(s.cutoff)} count toward it</p></div>
    ${us.length ? `<div class="units">${us.map(u => { const m = unitMastery(u), b = best(u.id); return `<a class="ucard" href="#u-${u.id}-learn" style="--acc:${u.color}">
      ${u.icon ? `<span class="uicon">${u.icon}</span>` : ''}<span class="num">${esc(u.num)}</span><span class="ubody"><span class="muted">${esc(u.group || 'Unit ' + u.num)}${u.testDate ? ' · test ' + fmt(u.testDate) : ''}</span><h3>${esc(u.title)}</h3><span class="sum">${esc(u.summary)}</span>
      <span class="ustat">${bar(m, m !== null && m < 70)}<span>${m === null ? 'Not practiced yet' : 'Practice ' + m + '%'}${b === null ? '' : ' · best test ' + b + '%'}</span></span></span></a>`; }).join('')}</div>
    <div class="finalrow"><a class="btn pri" href="#final-${s.id}">Practice the ${esc(s.short.toLowerCase())} final</a><span class="muted">${qn} questions${gn ? ` + ${gn} question makers` : ''} from ${plural(us.length, 'unit')}${bf === null ? '' : ' · best ' + bf + '%'}</span></div>`
    : `<p class="empty">No units yet. Units dated ${fmt(s.start)} to ${fmt(s.cutoff)} will appear here.</p>`}</section>`;
  }).join('')}</div>`;
}

/* ---------- UNIT ---------- */
const TABL = { learn: 'Learn', explore: 'See it work', cards: 'Flashcards', practice: 'Practice', write: 'Write it', test: 'Unit test' };
function unit(u, tab) {
  setAccent(u.color);
  store.set('lastUnit', u.id);
  tabs.innerHTML = `<a href="#home">← Units</a>` + C.TABS.filter(k => k !== 'explore' || u.explore).map(k => `<a href="#u-${u.id}-${k}" class="${k === tab ? 'on' : ''}">${k === 'explore' && u.explore.label ? esc(u.explore.label) : TABL[k]}</a>`).join('');
  main.innerHTML = `<div class="wrap"><div class="crumb"><span class="num sm">${esc(u.num)}</span><div><span class="muted">${esc(u.group || 'Unit ' + u.num)} · ${esc(semOf(u).name)}</span><h2>${esc(u.title)}</h2></div></div><div id="ub"></div></div>`;
  ({ learn, explore, cards, practice, write, test })[tab](u, $('#ub'));
}

function learn(u, ub) {
  const done = store.get('learned', {}), mine = done[u.id] = done[u.id] || {};
  const T = u.teach || {};
  const steps = u.lessons.map(([k, t]) => `<a class="lstep${mine[k] ? ' ok' : ''}" href="#les-${k}" data-jump="${k}"><b>${mine[k] ? '✓' : t.split('.')[0]}</b>${esc(t.replace(/^\d+\.\s*/, ''))}</a>`).join('');
  ub.innerHTML = (u.goals ? `<div class="goals"><h3>By the end of this unit you can</h3><ul>${u.goals.map(g => `<li>${g}</li>`).join('')}</ul></div>` : '') +
    flagBox(u.flags, 'Check with your teacher') +
    `<h2 class="sec">Lesson path</h2><p class="muted">Go in order: read the lesson, walk through the example, then answer both quick checks to earn the ✓. When every lesson has a ✓, try the lab, flashcards and practice.</p><nav class="lpath" aria-label="Lessons">${steps}</nav>` +
    `<div class="lessons">${u.lessons.map(([k, t, h, tip]) => {
      const tc = T[k];
      const ex = tc && tc.ex ? `<div class="worked"><h4>Worked example: ${esc(tc.ex[0])}</h4><p class="wq">${esc(tc.ex[1])}</p><ol class="wsteps">${tc.ex[2].map(st => `<li hidden>${esc(st)}</li>`).join('')}</ol><p class="wans" hidden><b>Answer:</b> ${esc(tc.ex[3])}</p><button class="ghost wnext">Show step 1 of ${tc.ex[2].length}</button></div>` : '';
      const ck = tc && tc.check ? `<div class="qcheck"><h4>Check yourself</h4>${tc.check.map((c, i) => `<div class="qc" data-i="${i}"><p>${esc(c[0])}</p><div class="qcopts">${C.shuffle(c[1].map((o, j) => [o, j]), Math.random).map(([o, j]) => `<button class="qco" data-ok="${j === 0 ? 1 : 0}">${esc(o)}</button>`).join('')}</div><p class="qcfb" aria-live="polite"></p></div>`).join('')}</div>` : '';
      return `<article class="lesson" id="les-${k}" data-k="${k}"><h3>${mine[k] ? '<span class="lok" title="Done">✓</span> ' : ''}${t}</h3>${h}<div class="tip"><b>Exam tip:</b> ${tip}</div>${ex}${ck}<button class="ghost" data-go="${k}">Practice this topic →</button></article>`;
    }).join('')}</div>`;
  $$('.worked').forEach(w => {
    const items = [...w.querySelectorAll('.wsteps li')], btn = w.querySelector('.wnext');
    let n = 0;
    const ans = w.querySelector('.wans');
    btn.addEventListener('click', () => {
      if (n >= items.length) { items.forEach(i => { i.hidden = true; }); ans.hidden = true; n = 0; btn.textContent = `Show step 1 of ${items.length}`; return; }
      items[n].hidden = false; n++;
      if (n < items.length) btn.textContent = `Show step ${n + 1} of ${items.length}`;
      else { ans.hidden = false; btn.textContent = 'Hide steps and try it yourself'; }
    });
  });
  $$('.lesson').forEach(a => {
    const k = a.dataset.k, tc = T[k];
    a.querySelectorAll('.qc').forEach(q => {
      const c = tc.check[+q.dataset.i];
      q.querySelectorAll('.qco').forEach(b => b.addEventListener('click', () => {
        const ok = b.dataset.ok === '1';
        q.querySelectorAll('.qco').forEach(x => x.classList.remove('bad'));
        b.classList.add(ok ? 'good' : 'bad');
        if (ok) { q.dataset.solved = '1'; q.querySelectorAll('.qco').forEach(x => { x.disabled = true; }); }
        q.querySelector('.qcfb').innerHTML = `<b>${ok ? 'Yes!' : 'Not quite, try again.'}</b> ${ok ? esc(c[2]) : ''}`;
        if ([...a.querySelectorAll('.qc')].every(x => x.dataset.solved) && !mine[k]) {
          mine[k] = true; store.set('learned', done);
          a.querySelector('h3').insertAdjacentHTML('afterbegin', '<span class="lok" title="Done">✓</span> ');
          const st = $(`.lstep[data-jump="${k}"]`); if (st) { st.classList.add('ok'); st.querySelector('b').textContent = '✓'; }
        }
      }));
    });
  });
  $$('[data-jump]').forEach(l => l.addEventListener('click', e => { e.preventDefault(); const el = $('#les-' + l.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  $$('[data-go]').forEach(b => b.addEventListener('click', () => { pTopic[u.id] = b.dataset.go; location.hash = `u-${u.id}-practice`; }));
}

function explore(u, ub) { ub.innerHTML = u.explore.html; cleanup = u.explore.init() || null; }

function cards(u, ub) {
  ub.innerHTML = `<p class="muted">Tap the card (or press Space) to flip. Cards you mark "Again" come back until you know them all.</p>
  <div class="card3d"><div class="flip" id="flip" tabindex="0" role="button" aria-label="Flip card"><div class="face front" id="fFront"></div><div class="face back" id="fBack"></div></div></div>
  <div class="stepper center"><button id="fAgain">Again</button><button class="pri" id="fGot">Got it ✓</button><button class="ghost" id="fReset">Shuffle and restart</button></div><p class="muted center" id="fStat" aria-live="polite"></p>`;
  let deck = [], known = 0;
  const flip = $('#flip');
  const show = () => {
    flip.classList.remove('f');
    if (!deck.length) { $('#fFront').textContent = 'Deck mastered!'; $('#fBack').textContent = 'Shuffle and restart to go again.'; $('#fStat').textContent = `All ${u.cards.length} cards known.`; $('#fGot').disabled = $('#fAgain').disabled = true; return; }
    $('#fGot').disabled = $('#fAgain').disabled = false;
    const [t, d] = deck[0];
    $('#fFront').textContent = t;
    setTimeout(() => { const k = $('#fBack'); if (k && deck[0] && deck[0][0] === t) k.textContent = d; }, 160);
    $('#fStat').textContent = `${known} of ${u.cards.length} known · ${plural(deck.length, 'card')} left`;
  };
  const reset = () => { deck = C.shuffle(u.cards); known = 0; show(); };
  flip.addEventListener('click', () => flip.classList.toggle('f'));
  flip.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip.classList.toggle('f'); } });
  $('#fGot').onclick = () => { if (!deck.length) return; deck = C.deckGot(deck); known++; show(); };
  $('#fAgain').onclick = () => { if (!deck.length) return; deck = C.deckAgain(deck); show(); };
  $('#fReset').onclick = reset;
  reset();
}

const pTopic = {}, pSeen = {};
let pCur = null;
function practice(u, ub) {
  const key = 'pstats_' + u.id, mkey = 'missed_' + u.id;
  let stats = pstats(u), missed = store.get(mkey, []), cur = null;
  const all = u.qs.concat(u.gq), seen = pSeen[u.id] = pSeen[u.id] || {};
  if (!Array.isArray(missed)) missed = [];
  pTopic[u.id] = pTopic[u.id] || 'all';
  ub.innerHTML = `<p class="muted">Pick a topic, answer, and read the explanation. Questions you miss go into "Missed" so you can redo them.</p><div class="chips" id="pTopics" role="group" aria-label="Topics"></div>
  <div class="grid2"><div class="panel" id="pBox" aria-live="polite"></div><div class="panel soft"><h3>Topic mastery</h3><div id="mastery"></div><button class="ghost" id="mReset">Reset practice stats</button></div></div>`;
  const drawChips = () => {
    const live = missed.filter(id => all.some(q => q.id === id));
    $('#pTopics').innerHTML = [['all', 'All topics'], ...Object.entries(u.topics), ['missed', `Missed (${live.length})`]].map(([k, v]) => `<button class="chip" data-t="${k}" aria-pressed="${k === pTopic[u.id]}" ${k === 'missed' && !live.length ? 'disabled' : ''}>${esc(v)}</button>`).join('');
    $$('#pTopics .chip').forEach(c => c.addEventListener('click', () => { pTopic[u.id] = c.dataset.t; next(); }));
  };
  const drawM = () => { $('#mastery').innerHTML = C.mastery(stats, u.topics).map(m => `<div class="trow"><span>${esc(m.label)}</span>${bar(m.pct, m.pct !== null && m.pct < 70)}<span>${m.pct === null ? '–' : m.pct + '%'}</span></div>`).join('') + '<p class="muted">Red means under 70%. Re-read that lesson card, then practice it again.</p>'; };
  const next = () => {
    let t = pTopic[u.id];
    let P = t === 'all' ? all : t === 'missed' ? all.filter(q => missed.includes(q.id)) : all.filter(q => q.t === t);
    if (!P.length) { pTopic[u.id] = t = 'all'; P = all; }
    drawChips();
    const pick = C.nextPractice(P, seen[t], Math.random);
    seen[t] = C.notePracticed(seen[t], pick.id, P);
    const q = pick.gen === undefined ? pick : C.genQ(u, pick.gen);
    cur = pCur = { q, opts: C.shuffle(q.o) };
    $('#pBox').innerHTML = `<span class="tag">${esc(u.topics[q.t])}</span>${q.generated ? '<span class="tag gen" title="A new version is made every time">Fresh numbers</span>' : ''}<div class="q">${esc(q.q)}</div>${figOf(q)}<div class="opts">${cur.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="key">${'ABCD'[i]}</span>${esc(o)}</button>`).join('')}</div><div id="pFb"></div>`;
    $$('#pBox .opt').forEach(b => b.addEventListener('click', () => answer(+b.dataset.i)));
  };
  const answer = i => {
    const { q, opts } = cur, ok = opts[i] === q.a;
    $$('#pBox .opt').forEach((b, j) => { b.disabled = true; if (opts[j] === q.a) b.classList.add('ok'); else if (j === i) b.classList.add('no'); });
    const s = stats[q.t] || { c: 0, n: 0 }; s.n++; if (ok) s.c++; stats[q.t] = s; store.set(key, stats);
    missed = ok ? missed.filter(id => id !== q.id) : missed.includes(q.id) ? missed : [...missed, q.id]; store.set(mkey, missed);
    $('#pFb').innerHTML = `<div class="fb ${ok ? 'good' : 'badfb'}"><b>${ok ? 'Correct!' : 'Not quite.'}</b> ${esc(q.e)}</div><button class="pri" id="pNext">Next question →</button>`;
    $('#pNext').onclick = next; $('#pNext').focus(); drawM(); drawChips();
  };
  $('#mReset').onclick = () => { stats = {}; missed = []; store.set(key, stats); store.set(mkey, missed); drawM(); drawChips(); };
  drawM(); next();
}


/* ---------- WRITE IT: free response (typed answers + proofs) ---------- */
const wState = {};
function write(u, ub) {
  const st = wState[u.id] = wState[u.id] || { mode: 'answers', proof: 0, right: 0, tried: 0 };
  const proofs = u.proofs || [];
  ub.innerHTML = `<p class="muted">Practice for a test that is <b>not</b> multiple choice: type your own answers, and write proofs before you look at a model.</p>
  <div class="chips" role="group" aria-label="Mode"><button class="chip" data-m="answers" aria-pressed="${st.mode === 'answers'}">Type the answer</button>${proofs.length ? `<button class="chip" data-m="reasons" aria-pressed="${st.mode === 'reasons'}">Fill in the reasons</button><button class="chip" data-m="scratch" aria-pressed="${st.mode === 'scratch'}">Write a proof from scratch</button>` : ''}</div><div id="wBox"></div>`;
  $$('[data-m]').forEach(b => b.addEventListener('click', () => { st.mode = b.dataset.m; write(u, ub); }));
  const box = $('#wBox');
  if (st.mode === 'answers') return writeAnswers(u, box, st);
  const pickRow = `<div class="chips" aria-label="Proofs">${proofs.map((p, i) => `<button class="chip" data-p="${i}" aria-pressed="${i === st.proof}">${esc(p.title)}</button>`).join('')}</div>`;
  const p = proofs[st.proof];
  const head = `<p><b>Given:</b> ${esc(p.given)}<br><b>Prove:</b> ${esc(p.prove)}</p>${p.fig || ''}`;
  if (st.mode === 'reasons') {
    const opts = [...C.REASONS].sort();
    box.innerHTML = pickRow + `<div class="panel proofbox">${head}<table class="proof"><thead><tr><th>#</th><th>Statement</th><th>Reason</th></tr></thead><tbody>${p.steps.map(([sm], i) => `<tr><td>${i + 1}</td><td>${esc(sm)}</td><td><select data-r="${i}" aria-label="Reason for step ${i + 1}"><option value="">Choose a reason…</option>${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select><div class="rfb" id="rfb${i}"></div></td></tr>`).join('')}</tbody></table>
    <div class="stepper"><button class="pri" id="rCheck">Check my reasons</button><button class="ghost" id="rReset">Clear</button></div><div id="rSum" aria-live="polite"></div></div>`;
    $('#rCheck').onclick = () => {
      let ok = 0;
      p.steps.forEach(([, rs], i) => {
        const v = $(`[data-r="${i}"]`).value, good = v === rs, alt = !good && v && C.sameGroup(v, rs);
        if (good || alt) ok++;
        $('#rfb' + i).innerHTML = !v ? `<span class="wrong">Pick a reason.</span> <span class="muted">Answer: ${esc(rs)}</span>` : good ? '<span class="right">✓</span>' : alt ? `<span class="right">✓ OK</span> <span class="muted">(the model uses: ${esc(rs)})</span>` : `<span class="wrong">✗</span> <span class="muted">Should be: ${esc(rs)}</span>`;
      });
      $('#rSum').innerHTML = `<div class="fb ${ok === p.steps.length ? 'good' : 'badfb'}"><b>${ok} of ${p.steps.length} reasons right.</b> ${ok === p.steps.length ? 'Nice. Try writing this one from scratch next.' : 'Read the corrections, then clear and try again.'}</div>`;
    };
    $('#rReset').onclick = () => write(u, ub);
  } else {
    box.innerHTML = pickRow + `<div class="grid2"><div class="panel proofbox">${head}<p class="muted">Write each step on paper or below, then reveal the model. The model has ${p.steps.length} steps; yours can differ and still be right if every reason is valid.</p><table class="proof"><thead><tr><th>#</th><th>Statement</th><th>Reason</th></tr></thead><tbody>${p.steps.map((_, i) => `<tr><td>${i + 1}</td><td><textarea rows="1" aria-label="Statement ${i + 1}"></textarea></td><td><textarea rows="1" aria-label="Reason ${i + 1}"></textarea></td></tr>`).join('')}</tbody></table>
    <button class="pri" id="sShow">Show the model proof</button></div><div class="panel soft" id="sModel" aria-live="polite"><h3>Model proof</h3><p class="muted">Hidden until you have tried it.</p><h3 style="margin-top:14px">Checklist</h3><ul><li>Step 1 lists the Given.</li><li>Look for free pieces: shared side (Reflexive), vertical angles, parallel-line angles, midpoint/bisector halves.</li><li>Name the shortcut (SSS, SAS, ASA, AAS, HL) only once all three parts are listed.</li><li>CPCTC comes after the triangles are congruent.</li><li>The last statement is the Prove, with a definition or converse as its reason.</li></ul></div></div>`;
    $('#sShow').onclick = () => { $('#sModel').innerHTML = `<h3>Model proof</h3><table class="proof"><thead><tr><th>#</th><th>Statement</th><th>Reason</th></tr></thead><tbody>${p.steps.map(([sm, rs], i) => `<tr><td>${i + 1}</td><td>${esc(sm)}</td><td>${esc(rs)}</td></tr>`).join('')}</tbody></table><p class="muted">Compare reason by reason. Substitution and Transitive are often interchangeable; theorem vs. converse is not.</p>`; };
  }
  $$('[data-p]').forEach(b => b.addEventListener('click', () => { st.proof = +b.dataset.p; write(u, ub); }));
}
function writeAnswers(u, box, st) {
  const pool = () => u.qs.concat(C.genAll(u)).filter(q => C.typeable(q.a));
  let q = null;
  const next = () => {
    const P = pool();
    q = P[Math.floor(Math.random() * P.length)];
    box.innerHTML = `<div class="grid2"><div class="panel"><span class="tag">${esc(u.topics[q.t])}</span><div class="q">${esc(q.q)}</div>${figOf(q)}
    <label for="wIn" class="muted">Your answer (numbers are enough: for "x = 4 or x = −2" type 4, −2; for a point type 3, −1; fractions like 5/2 are fine)</label>
    <div class="stepper"><input id="wIn" type="text" autocomplete="off" inputmode="text" class="tin"><button class="pri" id="wGo">Check</button></div><div id="wFb" aria-live="polite"></div></div>
    <div class="panel soft"><h3>This session</h3><div class="big">${st.right}<small>/ ${st.tried}</small></div><p class="muted">Work it out on paper first, like the real test. Show your steps there; type only the final answer here.</p></div></div>`;
    const go = () => {
      const v = $('#wIn').value.trim(); if (!v) return;
      const ok = C.checkAnswer(v, q.a); st.tried++; if (ok) st.right++;
      $('#wIn').disabled = true; $('#wGo').disabled = true;
      $('#wFb').innerHTML = `<div class="fb ${ok ? 'good' : 'badfb'}"><b>${ok ? 'Correct!' : 'Not quite.'}</b> Answer: <b>${esc(q.a)}</b>. ${esc(q.e)}</div><div class="stepper">${ok ? '' : '<button class="ghost" id="wMine">I had it right (count it)</button>'}<button class="pri" id="wNext">Next →</button></div>`;
      if (!ok) $('#wMine').onclick = () => { st.right++; $('#wMine').remove(); };
      $('#wNext').onclick = next; $('#wNext').focus();
    };
    $('#wGo').onclick = go; $('#wIn').addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); $('#wIn').focus();
  };
  next();
}

function test(u, ub) {
  const n = Math.min(25, u.qs.length + u.gq.length);
  examView(ub, { key: u.id, title: `${u.title} unit test`, pool: () => u.qs.concat(C.genAll(u)), n, min: Math.max(10, Math.round(n * 1.2)), bucket: q => q.t, label: k => u.topics[k], desc: `Questions from every topic in ${esc(u.title)}.` });
}

/* ---------- FINALS ---------- */
function final(s) {
  setAccent(null);
  tabs.innerHTML = `<a href="#home">← Units</a>` + B.semesters.map(x => `<a href="#final-${x.id}" class="${x === s ? 'on' : ''}">${esc(x.short)} final</a>`).join('');
  const us = unitsIn(s), pool = us.flatMap(u => u.qs), d = C.daysUntil(s.final), fresh = () => us.flatMap(u => u.qs.concat(C.genAll(u)));
  main.innerHTML = `<div class="wrap"><div class="crumb"><div><span class="muted">Final exam ${fmt(s.final)}${d >= 0 ? ` · ${plural(d, 'day')} away` : ''}</span><h2>${esc(s.name)} final practice</h2></div></div>${flagBox(s.flags, 'Check with your teacher')}<div id="ub"></div></div>`;
  if (!pool.length) { $('#ub').innerHTML = `<p class="empty">No units in this semester yet. Units dated ${fmt(s.start)} to ${fmt(s.cutoff)} are included automatically.</p>`; return; }
  const names = Object.fromEntries(us.map(u => [u.id, `${u.num}: ${u.title}`]));
  const n = Math.min(50, pool.length);
  examView($('#ub'), { key: 'final_' + s.id, title: `${s.name} final`, pool: fresh, n, min: Math.max(10, Math.round(n * 1.2)), bucket: q => q.unit, label: k => names[k],
    desc: `Cumulative, with questions spread evenly across ${us.map(u => esc(u.title)).join(', ')}.` });
}

/* ---------- EXAM ENGINE ---------- */
function examView(box, cfg) {
  if (ex && ex.cfg.key === cfg.key) { ex.box = box; drawEx(); return; }
  const hist = store.get('hist_' + cfg.key, []);
  const H = Array.isArray(hist) ? hist : [];
  box.innerHTML = `<div class="grid2"><div class="panel"><p>${cfg.desc}</p><ul><li><b>${cfg.n} questions</b>, ${cfg.min}-minute timer, no hints until you submit.</li><li>A fresh mix every attempt. Flag questions to come back to.</li><li>You get a score, a breakdown, and an explanation for every question.</li><li>Ready when you score <b>90%+</b> twice in a row.</li></ul>${ex ? `<p class="warnline">Another exam is in progress. Starting this one ends it without a score.</p>` : ''}<button class="pri" id="startEx">Start</button></div>
  <div class="panel soft"><h3>Past attempts</h3>${H.length ? H.slice(-8).reverse().map(h => `<div class="trow"><span>${esc(h.d)}</span>${bar(h.p, h.p < 70)}<span>${h.p}%</span></div>`).join('') : '<p class="muted">No attempts yet.</p>'}</div></div>`;
  $('#startEx').onclick = () => startEx(box, cfg);
}
function startEx(box, cfg) {
  clearInterval(tick);
  ex = { cfg, box, qs: C.pickExam(typeof cfg.pool === 'function' ? cfg.pool() : cfg.pool, cfg.n, cfg.bucket).map(q => ({ q, opts: C.shuffle(q.o), ans: null, flag: false })), i: 0, end: Date.now() + cfg.min * 60000 };
  tick = setInterval(timerTick, 500);
  drawEx();
}
function timerTick() {
  if (!ex) return;
  const left = ex.end - Date.now();
  if (left <= 0) { submitEx(true); return; }
  const t = $('#timer');
  if (t && ex.box.isConnected) { t.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`; t.classList.toggle('low', left < 120000); }
}
function drawEx() {
  const N = ex.qs.length, it = ex.qs[ex.i], done = ex.qs.filter(x => x.ans !== null).length;
  ex.box.innerHTML = `<div class="grid2"><div class="panel"><div class="exhead"><b>Question ${ex.i + 1} of ${N}</b><span class="timer" id="timer" aria-live="off">--:--</span></div>
  <div class="q">${esc(it.q.q)}</div>${figOf(it.q)}<div class="opts">${it.opts.map((o, j) => `<button class="opt ${it.ans === j ? 'pick' : ''}" data-j="${j}" aria-pressed="${it.ans === j}"><span class="key">${'ABCD'[j]}</span>${esc(o)}</button>`).join('')}</div>
  <div class="stepper"><button id="exPrev" ${ex.i ? '' : 'disabled'}>← Previous</button><button class="ghost" id="exFlag">${it.flag ? 'Unflag' : 'Flag for review'}</button><button class="pri" id="exNext">${ex.i < N - 1 ? 'Next →' : 'Review and submit'}</button></div></div>
  <div class="panel soft"><b>${done} of ${N} answered</b><div class="navgrid">${ex.qs.map((x, k) => `<button data-k="${k}" class="${x.ans !== null ? 'ans' : ''} ${k === ex.i ? 'cur' : ''} ${x.flag ? 'flg' : ''}" aria-label="Question ${k + 1}${x.ans !== null ? ', answered' : ''}${x.flag ? ', flagged' : ''}">${k + 1}</button>`).join('')}</div>
  <p class="muted">Filled = answered, red ring = flagged. You can leave this page; the timer keeps running.</p><button class="pri wide" id="exSub">Submit</button><div id="exWarn"></div></div></div>`;
  $$('#ub .opt').forEach(b => b.addEventListener('click', () => { it.ans = +b.dataset.j; drawEx(); }));
  $$('#ub .navgrid button').forEach(b => b.addEventListener('click', () => { ex.i = +b.dataset.k; drawEx(); }));
  $('#exPrev').onclick = () => { if (ex.i > 0) { ex.i--; drawEx(); } };
  $('#exFlag').onclick = () => { it.flag = !it.flag; drawEx(); };
  $('#exNext').onclick = () => { if (ex.i < N - 1) { ex.i++; drawEx(); } else confirmSub(); };
  $('#exSub').onclick = confirmSub;
  timerTick();
}
function confirmSub() {
  const left = ex.qs.filter(x => x.ans === null).length, fl = ex.qs.filter(x => x.flag).length;
  $('#exWarn').innerHTML = `<div class="fb">${left ? `<b>${plural(left, 'question')} unanswered</b> (counted wrong). ` : ''}${fl ? `${fl} flagged. ` : ''}Submit now?<div class="stepper"><button class="pri" id="exYes">Yes, submit</button><button id="exNo">Keep working</button></div></div>`;
  $('#exYes').onclick = () => submitEx(false); $('#exNo').onclick = () => { $('#exWarn').innerHTML = ''; };
}
function submitEx(timedOut) {
  clearInterval(tick);
  const { cfg, box } = ex;
  const r = C.scoreExam(ex.qs, cfg.bucket);
  ex = null;
  const now = new Date();
  const hist = store.get('hist_' + cfg.key, []);
  const H = Array.isArray(hist) ? hist : [];
  H.push({ d: now.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), p: r.pct });
  store.set('hist_' + cfg.key, H.slice(-30));
  if (!box.isConnected) return;
  box.innerHTML = `<div class="grid2"><div class="panel"><span class="muted">${esc(cfg.title)}${timedOut ? ' · time ran out' : ''}</span><div class="big">${r.pct}% <small>${r.grade}</small></div><p>${r.correct} of ${r.total} correct. ${r.pct >= 90 ? 'Excellent. Do one more attempt to confirm.' : r.pct >= 75 ? 'Solid. Review the weak areas, then retake.' : 'Keep going: re-read the lesson cards and practice the weak areas, then retake.'}</p>
  ${r.weak.length ? `<div class="tip"><b>Focus next on:</b> ${r.weak.map(k => esc(cfg.label(k))).join(', ')}</div>` : ''}<div class="stepper"><button class="pri" id="again">Take a new one</button></div></div>
  <div class="panel soft"><h3>Breakdown</h3>${Object.entries(r.by).map(([k, s]) => { const pp = Math.round(s.c / s.n * 100); return `<div class="trow"><span>${esc(cfg.label(k))}</span>${bar(pp, pp < 70)}<span>${s.c}/${s.n}</span></div>`; }).join('')}</div></div>
  <h2 class="sec">Review every question</h2>${r.res.map((x, k) => `<div class="rev ${x.ok ? '' : 'miss'}"><span class="tag">${esc(cfg.label(cfg.bucket(x.q)))}</span><b class="${x.ok ? 'right' : 'wrong'}">${x.ok ? '✓ Correct' : '✗ ' + (x.ans === null ? 'Unanswered' : 'Incorrect')}</b><div class="q">${k + 1}. ${esc(x.q.q)}</div>${figOf(x.q)}
  ${!x.ok && x.ans !== null ? `<div>Your answer: <span class="wrong">${esc(x.opts[x.ans])}</span></div>` : ''}<div>Correct answer: <span class="right">${esc(x.q.a)}</span></div><p class="muted">${esc(x.q.e)}</p></div>`).join('')}`;
  $('#again').onclick = () => startEx(box, cfg);
  scrollTo(0, 0);
}


/* ---------- SETTINGS: theme ---------- */
const SKINS = [['', 'Original', 'Charcoal and white, the classic look'], ['a', 'Blueprint', 'Navy drafting grid, crisp and technical'], ['b', 'Graph paper', 'Cream notebook paper with highlighter']];
function applySkin(k) { if (k) document.documentElement.dataset.skin = k; else delete document.documentElement.dataset.skin; }
function openSettings() {
  const dlg = $('#settings'), cur = store.get('skin', '') || '';
  dlg.innerHTML = `<form method="dialog"><h2>Settings</h2><fieldset><legend>Theme</legend>${SKINS.map(([k, n, d]) => `<label class="skinopt"><input type="radio" name="skin" value="${k}" ${k === cur ? 'checked' : ''}><span class="sw sw-${k || 'o'}" aria-hidden="true"></span><span><b>${n}</b><span class="muted">${d}</span></span></label>`).join('')}</fieldset><p class="muted">Saved on this device. Progress and scores are not affected.</p><div class="stepper"><button class="pri" value="done">Done</button></div></form>`;
  dlg.querySelectorAll('input[name=skin]').forEach(r => r.addEventListener('change', () => { store.set('skin', r.value); applySkin(r.value); }));
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
}
applySkin(store.get('skin', '') || '');
$('#setBtn').addEventListener('click', openSettings);

/* ---------- ROUTING ---------- */
function route() {
  if (cleanup) { try { cleanup(); } catch (e) { console.error(e); } cleanup = null; }
  const r = C.parseRoute(location.hash, B.units, B.semesters);
  try {
    if (r.view === 'unit') unit(r.unit, r.tab);
    else if (r.view === 'final') final(r.sem);
    else home();
  } catch (e) {
    console.error(e);
    main.innerHTML = `<div class="wrap"><p class="empty">Something went wrong showing this page. <a href="#home">Back to all units</a></p></div>`;
  }
  scrollTo(0, 0);
}
window.GEOH_APP = { route, get exam() { return ex; }, get practice() { return pCur; } };
(async () => {
  const load = src => new Promise((res, rej) => { const el = document.createElement('script'); el.src = src; el.onload = res; el.onerror = () => rej(new Error('Could not load ' + src)); document.head.appendChild(el); });
  for (const f of B.unitFiles) { try { await load('units/' + f); } catch (e) { console.error(e.message); } }
  const errs = C.validateCourse(B);
  if (errs.length) console.warn('GeoH content problems:\n' + errs.join('\n'));
  B.units.forEach(u => { u.qs = C.buildQs(u); u.gq = C.genEntries(u); });
  addEventListener('hashchange', route);
  route();
  document.documentElement.dataset.ready = '1';
})();
}
