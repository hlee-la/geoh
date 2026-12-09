/* GeoH figure helpers: small SVG builders shared by the unit files (questions, lessons and labs).
   Everything returns an SVG string. Coordinates are SVG pixels unless a helper says otherwise. */
(() => {
const r1 = v => Math.round(v * 10) / 10;
const txt = (x, y, s, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.size || 15}" font-weight="${o.w || 700}" text-anchor="${o.a || 'middle'}" fill="${o.fill || 'currentColor'}"${o.it ? ' font-style="italic"' : ''}>${s}</text>`;
const arrowDefs = id => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
let uid = 0;

/* Two lines cut by a transversal, angles 1-4 at the top crossing and 5-8 at the bottom one,
   numbered upper-left, upper-right, lower-left, lower-right at each crossing.
   o.labels: override any number (e.g. {1:'x°', 5:'(2x+10)°'}); o.hide: numbers to leave blank;
   o.par: draw parallel marks; o.names: [top, bottom, transversal]. */
function transversal(o = {}) {
  const id = 'ar' + (++uid), L = o.labels || {}, hide = new Set(o.hide || []);
  const names = o.names || ['m', 'n', 't'];
  const X = [186.7, 133.3], Y = [60, 140];
  const off = [[-9, -19], [19, -9], [-19, 13], [9, 22]];
  let s = `<svg viewBox="0 0 340 200" class="qsvg" role="img" aria-label="Lines ${names[0]} and ${names[1]} cut by transversal ${names[2]}, angles numbered 1 to 8">${arrowDefs(id)}`;
  s += `<g stroke="currentColor" stroke-width="2.2" fill="none"><path d="M20 60H310" marker-start="url(#${id})" marker-end="url(#${id})"/><path d="M20 140H310" marker-start="url(#${id})" marker-end="url(#${id})"/><path d="M96 196L224 4" marker-start="url(#${id})" marker-end="url(#${id})"/></g>`;
  if (o.par !== false) s += `<g stroke="currentColor" stroke-width="2" fill="none"><path d="M262 54l7 6l-7 6M262 134l7 6l-7 6"/></g>`;
  s += txt(322, 65, names[0], { it: 1 }) + txt(322, 145, names[1], { it: 1 }) + txt(232, 18, names[2], { it: 1, a: 'start' });
  for (let k = 0; k < 2; k++) for (let j = 0; j < 4; j++) {
    const n = k * 4 + j + 1;
    if (hide.has(n)) continue;
    const lab = L[n] !== undefined ? L[n] : String(n);
    s += txt(X[k] + off[j][0] + (lab.length > 1 && off[j][0] < 0 ? -lab.length * 3.4 : lab.length > 1 ? lab.length * 3.4 : 0), Y[k] + off[j][1], lab, { size: lab.length > 2 ? 13 : 15, fill: 'var(--acc-ink)' });
  }
  return s + '</svg>';
}

/* Coordinate grid. o.r: half-width of the grid (default 6). o.polys: [{p:[[x,y],...], labels:['A','B','C'], dash, color}].
   o.lines: [{x:k} or {y:k} or {p:[[x1,y1],[x2,y2]]}, label] for mirror lines. o.pts: [[x,y,label]]. */
function grid(o = {}) {
  const R = o.r || 6, S = o.size || 260, c = S / (2 * R + 2), cx = x => r1((x + R + 1) * c), cy = y => r1((R + 1 - y) * c);
  let s = `<svg viewBox="0 0 ${S} ${S}" class="qsvg grid" role="img" aria-label="${o.aria || 'Coordinate grid'}"><g stroke="var(--line)" stroke-width="1">`;
  for (let i = -R; i <= R; i++) s += `<path d="M${cx(i)} ${cy(-R)}V${cy(R)}M${cx(-R)} ${cy(i)}H${cx(R)}"/>`;
  s += `</g><g stroke="currentColor" stroke-width="1.6"><path d="M${cx(-R - .6)} ${cy(0)}H${cx(R + .6)}M${cx(0)} ${cy(-R - .6)}V${cy(R + .6)}"/></g>`;
  const tick = R > 8 ? 5 : 2;
  for (let i = -R; i <= R; i++) if (i && i % tick === 0) s += txt(cx(i), cy(0) + 14, i, { size: 10, w: 400 }) + txt(cx(0) - 5, cy(i) + 4, i, { size: 10, w: 400, a: 'end' });
  s += txt(cx(R + .6), cy(0) - 6, 'x', { size: 12, it: 1, a: 'end' }) + txt(cx(0) + 6, cy(R + .4), 'y', { size: 12, it: 1, a: 'start' });
  (o.lines || []).forEach(([ln, lab]) => {
    const d = ln.x !== undefined ? `M${cx(ln.x)} ${cy(-R - .5)}V${cy(R + .5)}` : ln.y !== undefined ? `M${cx(-R - .5)} ${cy(ln.y)}H${cx(R + .5)}` : `M${cx(ln.p[0][0])} ${cy(ln.p[0][1])}L${cx(ln.p[1][0])} ${cy(ln.p[1][1])}`;
    s += `<path d="${d}" stroke="#b45309" stroke-width="2" stroke-dasharray="6 4" fill="none"/>`;
    if (lab) s += txt(ln.x !== undefined ? cx(ln.x) + 4 : cx(R - .2), ln.x !== undefined ? cy(R - .3) : cy(ln.y) - 6, lab, { size: 12, fill: '#b45309', a: ln.x !== undefined ? 'start' : 'end' });
  });
  (o.polys || []).forEach(pg => {
    const col = pg.color || 'var(--acc)';
    s += `<polygon points="${pg.p.map(([x, y]) => cx(x) + ',' + cy(y)).join(' ')}" fill="${pg.dash ? 'none' : 'color-mix(in srgb,' + col + ' 18%,transparent)'}" stroke="${col}" stroke-width="2.4"${pg.dash ? ' stroke-dasharray="6 4"' : ''}/>`;
    const gx = pg.p.reduce((a, q) => a + q[0], 0) / pg.p.length, gy = pg.p.reduce((a, q) => a + q[1], 0) / pg.p.length;
    pg.p.forEach(([x, y], i) => {
      s += `<circle cx="${cx(x)}" cy="${cy(y)}" r="3.2" fill="${col}"/>`;
      if (pg.labels && pg.labels[i]) { const dx = x - gx, dy = y - gy, m = Math.hypot(dx, dy) || 1; s += txt(cx(x) + dx / m * 13, cy(y) - dy / m * 13 + 5, pg.labels[i], { size: 13, fill: col }); }
    });
  });
  (o.pts || []).forEach(([x, y, lab]) => { s += `<circle cx="${cx(x)}" cy="${cy(y)}" r="4" fill="var(--acc)"/>` + (lab ? txt(cx(x) + 7, cy(y) - 7, lab, { size: 13, a: 'start' }) : ''); });
  return s + '</svg>';
}

/* Triangle from three pixel points in a 320×220 box. o.v: vertex names; o.ang: text inside each corner;
   o.side: {AB:'text', BC:..., CA:...}; o.ext: {at: index of vertex, from: index of the side to extend, text}
   o.ticks: {AB:1, BC:2} congruence tick marks; o.right: index of a right-angle vertex. */
function tri(P, o = {}) {
  const v = o.v || ['A', 'B', 'C'], g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  const id = 'ar' + (++uid);
  let s = `<svg viewBox="0 0 ${o.w || 320} ${o.h || 220}" class="qsvg" role="img" aria-label="Triangle ${v.join('')}">${arrowDefs(id)}`;
  if (o.ext) {
    const a = P[o.ext.from], b = P[o.ext.at], d = [b[0] - a[0], b[1] - a[1]], m = Math.hypot(...d), e = [b[0] + d[0] / m * 70, b[1] + d[1] / m * 70];
    s += `<path d="M${r1(b[0])} ${r1(b[1])}L${r1(e[0])} ${r1(e[1])}" stroke="currentColor" stroke-width="2.2" marker-end="url(#${id})"/>`;
    const other = P[3 - o.ext.at - o.ext.from], u = [(other[0] - b[0]), (other[1] - b[1])], mu = Math.hypot(...u);
    const bis = [d[0] / m + u[0] / mu, d[1] / m + u[1] / mu], mb = Math.hypot(...bis) || 1;
    s += txt(b[0] + bis[0] / mb * 34, b[1] + bis[1] / mb * 34 + 5, o.ext.text, { size: 13, fill: 'var(--acc-ink)' });
  }
  s += `<polygon points="${P.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}" fill="color-mix(in srgb,var(--acc) 10%,transparent)" stroke="currentColor" stroke-width="2.2"/>`;
  P.forEach((p, i) => {
    const dx = p[0] - g[0], dy = p[1] - g[1], m = Math.hypot(dx, dy);
    s += txt(p[0] + dx / m * 16, p[1] + dy / m * 16 + 5, v[i], { it: 1 });
    if (o.ang && o.ang[i]) s += txt(p[0] - dx / m * (o.angD || 34), p[1] - dy / m * (o.angD || 34) + 5, o.ang[i], { size: 13, fill: 'var(--acc-ink)' });
  });
  const key = (i, j) => v[i] + v[j];
  [[0, 1], [1, 2], [2, 0]].forEach(([i, j]) => {
    const a = P[i], b = P[j], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = -(b[1] - a[1]), ny = b[0] - a[0], m = Math.hypot(nx, ny);
    let ux = nx / m, uy = ny / m;
    if ((mx + ux * 10 - g[0]) ** 2 + (my + uy * 10 - g[1]) ** 2 < (mx - g[0]) ** 2 + (my - g[1]) ** 2) { ux = -ux; uy = -uy; }
    const t = o.side && (o.side[key(i, j)] || o.side[key(j, i)]);
    if (t) s += txt(mx + ux * 16, my + uy * 16 + 5, t, { size: 13, w: 600 });
    const tk = o.ticks && (o.ticks[key(i, j)] || o.ticks[key(j, i)]);
    if (tk) for (let k = 0; k < tk; k++) { const sh = (k - (tk - 1) / 2) * 5, dx = (b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), dy = (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]); s += `<path d="M${r1(mx + dx * sh - ux * 6)} ${r1(my + dy * sh - uy * 6)}l${r1(ux * 12)} ${r1(uy * 12)}" stroke="currentColor" stroke-width="2"/>`; }
  });
  if (o.right !== undefined) {
    const p = P[o.right], a = P[(o.right + 1) % 3], b = P[(o.right + 2) % 3], u = [(a[0] - p[0]), (a[1] - p[1])], w = [(b[0] - p[0]), (b[1] - p[1])], mu = Math.hypot(...u), mw = Math.hypot(...w), k = 12;
    s += `<path d="M${r1(p[0] + u[0] / mu * k)} ${r1(p[1] + u[1] / mu * k)}l${r1(w[0] / mw * k)} ${r1(w[1] / mw * k)}l${r1(-u[0] / mu * k)} ${r1(-u[1] / mu * k)}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
  }
  return s + '</svg>';
}

/* Rays from one vertex. rays: [[angleDegrees, label]], o.arcs: [[fromIndex, toIndex, text]]. */
function rays(list, o = {}) {
  const id = "ar" + (++uid), V = o.at || [160, 190], L = 135;
  let s = `<svg viewBox="0 0 320 210" class="qsvg" role="img" aria-label="${o.aria || 'Rays from a common vertex'}">${arrowDefs(id)}<g stroke="currentColor" stroke-width="2.2">`;
  list.forEach(([a]) => { const t = a * Math.PI / 180; s += `<path d="M${V[0]} ${V[1]}L${r1(V[0] + Math.cos(t) * L)} ${r1(V[1] - Math.sin(t) * L)}" marker-end="url(#${id})"/>`; });
  s += '</g>';
  list.forEach(([a, lab]) => { const t = a * Math.PI / 180; s += txt(V[0] + Math.cos(t) * (L + 14), V[1] - Math.sin(t) * (L + 14) + 5, lab, { it: 1 }); });
  s += txt(V[0], V[1] + 18, o.v || 'D', { it: 1 });
  (o.arcs || []).forEach(([i, j, lab], k) => {
    const a = (list[i][0] + list[j][0]) / 2 * Math.PI / 180, rr = 48 + k * 14;
    s += txt(V[0] + Math.cos(a) * rr, V[1] - Math.sin(a) * rr + 5, lab, { size: 13, fill: 'var(--acc-ink)' });
  });
  return s + '</svg>';
}

/* A segment with points at given relative positions: [[pos 0..1, name, lengthTextToNext?]] */
function seg(points) {
  const X = p => 24 + p * 272;
  let s = `<svg viewBox="0 0 320 70" class="qsvg" role="img" aria-label="Points on a segment"><path d="M24 36H296" stroke="currentColor" stroke-width="2.4"/>`;
  points.forEach(([p, n, t], i) => {
    s += `<circle cx="${r1(X(p))}" cy="36" r="4.5" fill="currentColor"/>` + txt(X(p), 24, n, { it: 1 });
    if (t && points[i + 1]) s += txt((X(p) + X(points[i + 1][0])) / 2, 58, t, { size: 13, w: 600, fill: 'var(--acc-ink)' });
  });
  return s + '</svg>';
}


/* Named points joined by segments: pts {A:[x,y],...}, segs ['AB','BC',...]; o.ticks {AB:1}; o.right ['D', 'A', 'C'] (corner at the middle letter). */
function shape(pts, segs, o = {}) {
  const g = Object.values(pts).reduce((a, p) => [a[0] + p[0], a[1] + p[1]], [0, 0]).map(v => v / Object.keys(pts).length);
  let s = `<svg viewBox="0 0 ${o.w || 320} ${o.h || 220}" class="qsvg" role="img" aria-label="${o.aria || 'Figure with points ' + Object.keys(pts).join(', ')}"><g stroke="currentColor" stroke-width="2.2" fill="none">`;
  segs.forEach(sg => { const a = pts[sg[0]], b = pts[sg[1]]; s += `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}"/>`; });
  s += '</g>';
  Object.entries(o.ticks || {}).forEach(([sg, k]) => {
    const a = pts[sg[0]], b = pts[sg[1]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = -(b[1] - a[1]) / L, uy = (b[0] - a[0]) / L, dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L;
    for (let i = 0; i < k; i++) { const sh = (i - (k - 1) / 2) * 5; s += `<path d="M${r1(mx + dx * sh - ux * 6)} ${r1(my + dy * sh - uy * 6)}l${r1(ux * 12)} ${r1(uy * 12)}" stroke="currentColor" stroke-width="2"/>`; }
  });
  (o.right || []).forEach(([p1, c, p2]) => {
    const P = pts[c], a = pts[p1], b = pts[p2], u = [a[0] - P[0], a[1] - P[1]], w = [b[0] - P[0], b[1] - P[1]], mu = Math.hypot(...u), mw = Math.hypot(...w), k = 11;
    s += `<path d="M${r1(P[0] + u[0] / mu * k)} ${r1(P[1] + u[1] / mu * k)}l${r1(w[0] / mw * k)} ${r1(w[1] / mw * k)}l${r1(-u[0] / mu * k)} ${r1(-u[1] / mu * k)}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
  });
  Object.entries(pts).forEach(([n, p]) => {
    const off = (o.lab && o.lab[n]) || (() => { const dx = p[0] - g[0], dy = p[1] - g[1], m = Math.hypot(dx, dy) || 1; return [dx / m * 15, dy / m * 15]; })();
    s += txt(p[0] + off[0], p[1] + off[1] + 5, n, { it: 1 });
  });
  Object.entries(o.text || {}).forEach(([t, p]) => { s += txt(p[0], p[1], t, { size: 13, fill: 'var(--acc-ink)' }); });
  return s + '</svg>';
}

window.GEOFIG = { transversal, grid, tri, rays, seg, shape, txt };
})();
