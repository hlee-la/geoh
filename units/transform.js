/* GeoH unit 3: Transformations (matches the class Unit 3 Review):
   coordinate rules for translations, rotations about the origin and reflections; applying rules;
   naming a transformation from a picture; compositions and the single transformation that replaces them;
   using two rigid motions to show two triangles are congruent. */
(() => {
const $ = s => document.querySelector(s);
const F = window.GEOFIG, C = window.GEOH_CORE;
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pk = (r, a) => a[Math.floor(r() * a.length)];
const n2s = v => String(v).replace('-', '−');
const pt = p => `(${n2s(p[0])}, ${n2s(p[1])})`;

/* a rigid motion is [[a, b], [c, d], [e, f]]: (x, y) -> (a·x + b·y + e, c·x + d·y + f) */
const T = (a, b, c, d, e = 0, f = 0) => [[a, b], [c, d], [e, f]];
const BASIC = [
  ['a reflection across the x-axis', T(1, 0, 0, -1)],
  ['a reflection across the y-axis', T(-1, 0, 0, 1)],
  ['a reflection across the line y = x', T(0, 1, 1, 0)],
  ['a reflection across the line y = −x', T(0, -1, -1, 0)],
  ['a rotation 90° counterclockwise about the origin', T(0, -1, 1, 0)],
  ['a rotation 180° about the origin', T(-1, 0, 0, -1)],
  ['a rotation 90° clockwise (270° counterclockwise) about the origin', T(0, 1, -1, 0)]
];
const apply = (t, p) => [t[0][0] * p[0] + t[0][1] * p[1] + t[2][0], t[1][0] * p[0] + t[1][1] * p[1] + t[2][1]];
const then = (t1, t2) => { /* do t1 first, then t2 */
  const [[a, b], [c, d], [e, f]] = t2, [[p, q], [s, u], [g, h]] = t1;
  return T(a * p + b * s, a * q + b * u, c * p + d * s, c * q + d * u, a * g + b * h + e, c * g + d * h + f);
};
const term = (a, b, k) => {
  let s = '';
  [[a, 'x'], [b, 'y']].forEach(([c, v]) => { if (!c) return; s += s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : ''); s += v; });
  if (k) s += s ? (k < 0 ? ' − ' : ' + ') + Math.abs(k) : n2s(k);
  return s || '0';
};
const rule = t => `(x, y) → (${term(t[0][0], t[0][1], t[2][0])}, ${term(t[1][0], t[1][1], t[2][1])})`;
const trans = (a, b) => ['a translation ' + [a ? `${Math.abs(a)} ${a > 0 ? 'right' : 'left'}` : '', b ? `${Math.abs(b)} ${b > 0 ? 'up' : 'down'}` : ''].filter(Boolean).join(' and '), T(1, 0, 0, 1, a, b)];

const TRI0 = [[-2, 3], [-5, -2], [1, -4]];
const g = (polys, o = {}) => F.grid({ r: o.r || 7, polys, lines: o.lines, aria: o.aria || 'Triangle on a coordinate grid' });
const pre = (p, l = ['A', 'B', 'C']) => ({ p, labels: l });
const img = (p, l = ["A'", "B'", "C'"]) => ({ p, labels: l, dash: true, color: '#b45309' });

const LESSONS = [
['rules', '1. The coordinate rules', `<ul><li><b>Translation</b> a right/left, b up/down: <b>(x, y) → (x + a, y + b)</b>.</li><li><b>Reflect across the x-axis</b>: (x, y) → (x, −y). <b>Across the y-axis</b>: (x, y) → (−x, y).</li><li><b>Reflect across y = x</b>: (x, y) → (y, x). <b>Across y = −x</b>: (x, y) → (−y, −x).</li><li><b>Rotate 90° counterclockwise</b> about the origin: (x, y) → (−y, x).</li><li><b>Rotate 180°</b>: (x, y) → (−x, −y).</li><li><b>Rotate 270° counterclockwise</b> (= 90° clockwise): (x, y) → (y, −x).</li><li>Reflect across a vertical line <b>x = k</b>: (x, y) → (2k − x, y). Across a horizontal line <b>y = k</b>: (x, y) → (x, 2k − y).</li></ul>`, 'Check a rotation with one point: (1, 0) turned 90° counterclockwise lands on (0, 1). (−y, x) sends (1, 0) to (0, 1). ✓'],
['apply', '2. Applying a rule, one step at a time', `<ul><li>Write the rule, then put the point's numbers in place of x and y. For (x, y) → (−y, x) and P(4, −1): −y = −(−1) = 1 and x = 4, so P′ = (1, 4).</li><li>Watch the signs: −y means "the opposite of y", so a negative y becomes positive.</li><li>For two steps, use the <b>image</b> from step 1 as the input to step 2 (it gets a double prime: A″).</li><li>To undo a translation, do the opposite: the pre-image of A′ after (x + 4, y − 6) is (x − 4, y + 6).</li><li>Moving a whole figure? Do each vertex the same way, then connect the image points in the same order.</li></ul>`, 'Write the rule above the point and substitute carefully. Most mistakes are sign mistakes on −y or −x.'],
['identify', '3. Naming a transformation from a picture', `${g([pre(TRI0), img(TRI0.map(p => [-p[1], p[0]]))], { aria: 'Triangle ABC and its 90 degree counterclockwise rotation' })}<ul><li>Write down one vertex and its image, then test the rules: A(−2, 3) → A'(−3, −2) fits (−y, x), a <b>90° counterclockwise rotation</b>. Always check a second vertex.</li><li><b>Translation</b>: same size, same direction ("slides"); every point moves the same amount.</li><li><b>Reflection</b>: the figure is flipped, so the vertex order (clockwise vs counterclockwise) reverses.</li><li><b>Rotation</b>: the figure is turned; vertex order stays the same.</li><li>Translations, reflections and rotations are <b>rigid motions</b> (isometries): they keep lengths and angle measures, so the image is <b>congruent</b> to the pre-image.</li></ul>`, 'Did the letters A → B → C change from clockwise to counterclockwise? Then a reflection (or an odd number of them) happened.'],
['compose', '4. Compositions of transformations', `<ul><li>A <b>composition</b> is one transformation followed by another. Apply step 1, then apply step 2 to the result. <b>Order can matter.</b></li><li>Two reflections across <b>parallel lines</b> = a <b>translation</b> twice the distance between the lines, in the direction from the first line to the second. Across x = −1 then x = 7: translation <b>16 right</b>, (x, y) → (x + 16, y). Across x = 7 then x = −1: <b>16 left</b>.</li><li>Two reflections across <b>intersecting lines</b> = a <b>rotation</b> about the intersection point by twice the angle between the lines. Across x = p then y = q (perpendicular): rotation <b>180° about (p, q)</b>, (x, y) → (2p − x, 2q − y).</li><li>Splitting a single rule into two steps: (x, y) → (−x, y + 1) = reflect across the y-axis, then translate 1 up. (x, y) → (x − 2, −y) = reflect across the x-axis, then translate 2 left (a <b>glide reflection</b>). (x, y) → (−x + 2, −y) = rotate 180°, then translate 2 right. (x, y) → (y − 1, x + 2) = reflect across y = x, then translate 1 left and 2 up.</li><li>To find the single rule, plug step 1's output into step 2. Reflect across the y-axis (−x, y), then translate (x + 3, y − 1): (−x + 3, y − 1).</li></ul>`, 'Two parallel mirrors = slide. Two crossing mirrors = turn. The amount is always DOUBLE the gap or angle.'],
['congruence', '5. Proving triangles congruent with transformations', `<ul><li>Two figures are <b>congruent</b> if a sequence of rigid motions maps one exactly onto the other.</li><li>Strategy: first <b>flip or turn</b> so the triangle faces the right way (match the vertex order and orientation), then <b>slide</b> it into place. Track one vertex the whole way, and check the others.</li><li>Match the <b>letters in order</b>: △ABC ≅ △FED means A → F, B → E, C → D. Use the congruence marks on the sides to see which vertex goes where.</li><li>Write each step as a rule, then combine them into one rule by plugging step 1 into step 2.</li><li>Dilations are NOT rigid motions: they change size, so they make similar figures, not congruent ones.</li></ul>`, 'Name the correspondence first (A → F...). Then pick the flip or turn that puts each vertex in the right spot.']];

/* Learn tab: a worked example (revealed one step at a time) and two quick checks per lesson topic */
const TEACH = {
  rules: { ex: ['One point, four rules', 'Send P(3, −2) through four transformations.', ['Rotate 90° counterclockwise, (−y, x): (2, 3).', 'Rotate 180°, (−x, −y): (−3, 2).', 'Reflect across the y-axis, (−x, y): (−3, −2).', 'Reflect across y = x, (y, x): (−2, 3).'], '(2, 3), (−3, 2), (−3, −2), (−2, 3)'],
    check: [['Which is the rule for a 180° rotation about the origin?', ['(x, y) → (−x, −y)', '(x, y) → (−y, x)', '(x, y) → (y, −x)', '(x, y) → (x, −y)'], 'Both coordinates change sign.'], ['Reflect (−5, 4) across the x-axis.', ['(−5, −4)', '(5, 4)', '(4, −5)', '(5, −4)'], 'Across the x-axis only y changes sign.']] },
  apply: { ex: ['Two steps on one point', 'Translate A(−1, 4) by (x + 6, y − 9), then reflect across the x-axis.', ['Step 1: (−1 + 6, 4 − 9) = (5, −5).', 'Step 2 uses the result from step 1, not the original point.', 'Across the x-axis: (5, −(−5)) = (5, 5).', 'Final image: A″(5, 5).'], 'A″(5, 5)'],
    check: [['Apply (x, y) → (x + 2, y − 3) to (4, 1).', ['(6, −2)', '(2, 4)', '(6, 4)', '(7, −1)'], 'x + 2 = 6 and y − 3 = −2.'], ['Rotate (2, 5) 90° clockwise about the origin.', ['(5, −2)', '(−5, 2)', '(−2, −5)', '(2, −5)'], '(y, −x) = (5, −2).']] },
  identify: { ex: ['Test the rules', 'A(1, 2) → A′(−2, 1) and B(4, 2) → B′(−2, 4). What happened?', ['Translation? A moved (−3, −1) but B moved (−6, +2). Different, so no.', 'Try (−y, x): A(1, 2) → (−2, 1). ✓', 'Check B: (−2, 4). ✓', 'So it is a 90° counterclockwise rotation about the origin.'], 'Rotation 90° counterclockwise'],
    check: [['A(2, 5) → A′(2, −5) and B(−1, 3) → B′(−1, −3). Which transformation?', ['Reflection across the x-axis', 'Reflection across the y-axis', 'Rotation 180°', 'Translation down 10'], 'x stays, y changes sign: (x, −y).'], ['Which rigid motion reverses the order of the vertices (orientation)?', ['A reflection', 'A rotation', 'A translation', 'None of them can'], 'Only reflections flip orientation.']] },
  compose: { ex: ['Two parallel mirrors', 'Reflect P(0, 5) across x = 1, then across x = 4. What single transformation is it?', ['Across x = 1: 0 is 1 left of the line, so the image is 1 right: (2, 5).', 'Across x = 4: 2 is 2 left of the line, so the image is 2 right: (6, 5).', 'P moved 6 to the right. The lines are 3 apart, and 2 · 3 = 6.', 'It is a translation 6 units right.'], 'Translation 6 right'],
    check: [['Reflect across the x-axis, then across the y-axis. What single transformation is this?', ['Rotation 180° about the origin', 'Translation', 'Reflection across y = x', 'Rotation 90°'], '(x, −y) then (−x, −y): a half turn.'], ['Which two steps give (x, y) → (−x, y − 3)?', ['Reflect across the y-axis, then translate 3 down', 'Reflect across the x-axis, then translate 3 left', 'Rotate 180°, then translate 3 down', 'Translate 3 up, then reflect across the y-axis'], 'The first step makes (−x, y); the second subtracts 3 from y.']] },
  congruence: { ex: ['Show two triangles are congruent', 'A(1, 1), B(4, 1), C(1, 3) and D(−1, −1), E(−4, −1), F(−1, −3). Is △ABC ≅ △DEF?', ['Look for a pattern: every coordinate changed sign.', 'That is a rotation of 180° about the origin, (−x, −y).', 'Check: A → (−1, −1) = D, B → (−4, −1) = E, C → (−1, −3) = F. ✓', 'A rotation is a rigid motion, so △ABC ≅ △DEF.'], 'Yes, by a 180° rotation'],
    check: [['Which is NOT a rigid motion?', ['A dilation', 'A rotation', 'A reflection', 'A translation'], 'A dilation changes size.'], ['△JKL ≅ △PQR. Which side matches KL?', ['QR', 'PQ', 'PR', 'JL'], 'K → Q and L → R.']] }
};

const CARDS = [
['Transformation', 'A change in the position, size or shape of a figure.'],
['Pre-image / image', 'The original figure / the figure after the transformation (marked with primes: A′).'],
['Rigid motion (isometry)', 'A transformation that keeps lengths and angle measures: translation, reflection, rotation.'],
['Translation', '(x, y) → (x + a, y + b): slide every point the same amount.'],
['Reflection across the x-axis', '(x, y) → (x, −y)'],
['Reflection across the y-axis', '(x, y) → (−x, y)'],
['Reflection across y = x', '(x, y) → (y, x)'],
['Reflection across y = −x', '(x, y) → (−y, −x)'],
['Rotation 90° counterclockwise', '(x, y) → (−y, x)'],
['Rotation 180°', '(x, y) → (−x, −y)'],
['Rotation 270° counterclockwise', '(x, y) → (y, −x), the same as 90° clockwise'],
['Composition', 'Two or more transformations done in order; apply the first, then the second.'],
['Reflections across parallel lines', 'Equal a translation of twice the distance between the lines.'],
['Reflections across intersecting lines', 'Equal a rotation about the intersection by twice the angle between the lines.'],
['Glide reflection', 'A translation combined with a reflection across a line parallel to the translation.'],
['Congruent figures', 'Figures where one maps exactly onto the other with rigid motions.']
];

const SQ = [[-4, 1], [1, 5], [-3, -2]];
const Q = [
/* rules */
['rules', 'What is the coordinate rule to translate a figure 4 units right and 3 units up?', ['(x, y) → (x + 4, y + 3)', '(x, y) → (x + 3, y + 4)', '(x, y) → (x − 4, y + 3)', '(x, y) → (4x, 3y)'], 'Right adds to x; up adds to y.'],
['rules', 'What is the coordinate rule to rotate a figure 90° counterclockwise about the origin?', ['(x, y) → (−y, x)', '(x, y) → (y, −x)', '(x, y) → (−x, −y)', '(x, y) → (y, x)'], 'Test with (1, 0): it should land on (0, 1). (−y, x) gives (0, 1).'],
['rules', 'What is the coordinate rule to reflect a figure across the y-axis?', ['(x, y) → (−x, y)', '(x, y) → (x, −y)', '(x, y) → (y, x)', '(x, y) → (−x, −y)'], 'Across the y-axis, left and right swap, so x changes sign.'],
['rules', 'The rule (x, y) → (y, x) is', ['a reflection across the line y = x', 'a rotation 90° counterclockwise', 'a reflection across the y-axis', 'a rotation 180°'], 'Swapping the coordinates mirrors points across y = x.'],
['rules', 'The rule (x, y) → (−x, −y) is', ['a rotation 180° about the origin', 'a reflection across the x-axis', 'a reflection across the line y = −x', 'a rotation 90° clockwise'], 'Both signs change: a half turn. (Across y = −x would also swap the coordinates.)'],
['rules', 'The rule (x, y) → (x − 3, y + 1) moves a figure', ['3 left and 1 up', '3 right and 1 down', '1 left and 3 up', '3 down and 1 right'], 'Subtracting from x moves left; adding to y moves up.'],
['rules', 'Which rule reflects a point across the vertical line x = 2?', ['(x, y) → (4 − x, y)', '(x, y) → (2 − x, y)', '(x, y) → (x − 4, y)', '(x, y) → (x, 4 − y)'], 'Across x = k the rule is (2k − x, y). Check: (2, 5) stays put, (0, 0) goes to (4, 0).'],
/* apply */
['apply', 'Apply (x, y) → (x + 1, y − 5) to A(−4, 4). Where is A′?', ['(−3, −1)', '(−5, 9)', '(−3, 9)', '(5, −1)'], 'x: −4 + 1 = −3. y: 4 − 5 = −1.'],
['apply', 'Apply (x, y) → (x − 3, y + 1) to B(3, 5). Where is B′?', ['(0, 6)', '(6, 4)', '(0, 4)', '(2, 2)'], 'x: 3 − 3 = 0; y: 5 + 1 = 6.'],
['apply', 'Rotate P(2, −5) 90° counterclockwise about the origin.', ['(5, 2)', '(−5, −2)', '(−2, 5)', '(5, −2)'], '(−y, x) = (−(−5), 2) = (5, 2).'],
['apply', 'Reflect Q(−6, 1) across the x-axis.', ['(−6, −1)', '(6, 1)', '(1, −6)', '(6, −1)'], 'Across the x-axis only y changes sign.'],
['apply', 'Apply (x, y) → (y, x) to triangle X(−4, 1), Y(1, 5), Z(−3, −2). Where is Y′?', ['(5, 1)', '(1, 5)', '(−5, −1)', '(−1, 5)'], 'Swap the coordinates: Y(1, 5) → (5, 1).', g([pre(SQ, ['X', 'Y', 'Z'])])],
['apply', 'Apply (x, y) → (−x, −y) to D(−4, −2). Where is D′?', ['(4, 2)', '(−4, 2)', '(4, −2)', '(2, 4)'], 'A 180° rotation changes both signs.'],
['apply', 'Reflect E(3, −7) across the line y = −x.', ['(7, −3)', '(−3, 7)', '(−7, 3)', '(−3, −7)'], '(x, y) → (−y, −x): (−(−7), −3) = (7, −3).'],
['apply', 'Rotate F(−5, 2) 270° counterclockwise about the origin.', ['(2, 5)', '(−2, −5)', '(5, −2)', '(2, −5)'], '(x, y) → (y, −x) = (2, 5).'],
['rules', 'Which rule is a rotation 90° clockwise about the origin?', ['(x, y) → (y, −x)', '(x, y) → (−y, x)', '(x, y) → (−y, −x)', '(x, y) → (x, −y)'], '90° clockwise = 270° counterclockwise. Test (0, 1): it should land on (1, 0).'],
['identify', 'P(4, 1) maps to P′(−1, −4) and Q(2, 3) maps to Q′(−3, −2). What is the transformation?', ['A reflection across the line y = −x', 'A rotation 180° about the origin', 'A reflection across the line y = x', 'A rotation 90° counterclockwise'], '(x, y) → (−y, −x) fits both points.'],
/* identify */
['identify', 'Triangle ABC is shown solid and A′B′C′ dashed. Which transformation maps ABC onto A′B′C′?', ['A rotation 90° counterclockwise about the origin', 'A reflection across the y-axis', 'A rotation 180° about the origin', 'A translation 3 left and 1 down'], 'A(−2, 3) → A′(−3, −2) fits (−y, x). Check B(−5, −2) → (2, −5). ✓', g([pre(TRI0), img(TRI0.map(p => [-p[1], p[0]]))])],
['identify', 'Which transformation maps the solid triangle onto the dashed one?', ['A reflection across the x-axis', 'A reflection across the y-axis', 'A rotation 180° about the origin', 'A rotation 90° clockwise about the origin'], 'Every x stays the same and every y changes sign: (x, −y).', g([pre([[1, 2], [5, 5], [4, 1]]), img([[1, -2], [5, -5], [4, -1]])])],
['identify', 'Every vertex of the solid triangle moved to the dashed triangle. Which transformation is it?', ['A translation 6 left and 2 down', 'A translation 2 left and 6 down', 'A reflection across the line y = x', 'A rotation 90° clockwise'], 'Each vertex moved the same way: x − 6, y − 2.', g([pre([[1, 2], [5, 5], [4, 1]]), img([[-5, 0], [-1, 3], [-2, -1]])])],
['identify', 'A figure is flipped so its vertices go clockwise instead of counterclockwise. What kind of rigid motion could do this?', ['A reflection', 'A rotation', 'A translation', 'A rotation followed by a translation'], 'Only reflections reverse orientation. Rotations and translations keep it.'],
['identify', 'A(2, 3) maps to A′(3, −2) and B(4, 1) maps to B′(1, −4). Which transformation is it?', ['A rotation 90° clockwise about the origin', 'A rotation 90° counterclockwise about the origin', 'A reflection across the line y = x', 'A reflection across the x-axis'], '(x, y) → (y, −x) fits both points: that is 90° clockwise (270° counterclockwise).'],
/* compose */
['compose', 'What single transformation replaces two reflections across parallel lines?', ['A translation', 'A rotation', 'A reflection', 'A dilation'], 'The distance moved is twice the distance between the lines.'],
['compose', 'What single transformation replaces two reflections across a pair of intersecting lines?', ['A rotation about the intersection point', 'A translation', 'A reflection across the angle bisector', 'A glide reflection'], 'The rotation angle is twice the angle between the lines.'],
['compose', 'Reflect across x = −1, then across x = 7. What single transformation is this?', ['A translation 16 units right', 'A translation 8 units right', 'A translation 16 units left', 'A rotation 180° about (3, 0)'], 'Twice the distance (2 · 8 = 16) in the direction from the first line to the second (right).'],
['compose', 'Reflect across x = 7, then across x = −1. What single transformation is this?', ['A translation 16 units left', 'A translation 16 units right', 'A translation 8 units left', 'A reflection across x = 3'], 'Same distance as before, but now from x = 7 toward x = −1: left.'],
['compose', 'Reflect across x = p, then across y = q. What single transformation is this?', ['A rotation 180° about (p, q)', 'A translation 2p right and 2q up', 'A reflection across the line y = x', 'A rotation 90° about (p, q)'], 'The lines are perpendicular (90° apart), so the rotation is 2 · 90° = 180° about where they cross. Rule: (2p − x, 2q − y).'],
['compose', 'The rule (x, y) → (−x, y + 1) can be done in two steps. Which steps work?', ['Reflect across the y-axis, then translate 1 up', 'Reflect across the x-axis, then translate 1 right', 'Rotate 180°, then translate 1 up', 'Translate 1 right, then reflect across the x-axis'], 'Step 1 (−x, y) is the y-axis reflection; step 2 adds 1 to y.'],
['compose', 'The rule (x, y) → (x − 2, −y) can be done in two steps. Which steps work?', ['Reflect across the x-axis, then translate 2 left', 'Reflect across the y-axis, then translate 2 left', 'Rotate 180°, then translate 2 right', 'Translate 2 left, then reflect across the y-axis'], '(x, −y) is the x-axis reflection, then subtract 2 from x. This is a glide reflection.'],
['compose', 'The rule (x, y) → (−x + 2, −y) can be done in two steps. Which steps work?', ['Rotate 180° about the origin, then translate 2 right', 'Reflect across the x-axis, then translate 2 right', 'Reflect across the y-axis, then translate 2 left', 'Rotate 90° counterclockwise, then translate 2 right'], '(−x, −y) is the 180° rotation; then add 2 to x.'],
['compose', 'The rule (x, y) → (y − 1, x + 2) can be done in two steps. Which steps work?', ['Reflect across y = x, then translate 1 left and 2 up', 'Rotate 90° counterclockwise, then translate 1 left and 2 up', 'Translate 1 left and 2 up, then reflect across y = x', 'Reflect across y = −x, then translate 1 right and 2 down'], '(y, x) is the y = x reflection; then x − 1 and y + 2. (Translating first would give (y + 2, x − 1).)'],
['compose', 'Reflect across the y-axis, then translate (x, y) → (x + 3, y − 1). What is the single rule?', ['(x, y) → (−x + 3, y − 1)', '(x, y) → (−x − 3, y − 1)', '(x, y) → (x + 3, −y − 1)', '(x, y) → (−x + 3, −y + 1)'], 'Plug step 1 (−x, y) into step 2: (−x + 3, y − 1).'],
/* congruence */
['congruence', 'Why does a sequence of reflections, rotations and translations prove two triangles congruent?', ['Rigid motions keep every side length and angle measure the same', 'They always move the triangle to the origin', 'They make the triangle larger by the same factor', 'They keep the triangle in the same quadrant'], 'Rigid motions (isometries) preserve size and shape, so the image is congruent.'],
['congruence', 'Which transformation does NOT always produce a congruent image?', ['A dilation', 'A rotation', 'A reflection', 'A translation'], 'A dilation changes size, so the image is only similar.'],
['congruence', 'Which property is NOT kept by every rigid motion?', ['Orientation (the order of the vertices)', 'Side lengths', 'Angle measures', 'Area'], 'Reflections reverse orientation; all rigid motions keep lengths, angles and area.'],
['congruence', 'To map △ABC onto a congruent △DEF that is flipped and moved, what is a good plan?', ['Reflect first to fix the orientation, then translate into place', 'Translate twice in different directions', 'Dilate by a factor of 1, then rotate 360°', 'Rotate 360° and then translate'], 'A flip needs a reflection; then a slide (or turn) moves it into position.'],
['congruence', '△ABC ≅ △FED. Which vertex does B map to?', ['E', 'D', 'F', 'C'], 'Match the letters in order: A → F, B → E, C → D.'],
/* ---- added set ---- */
['rules', 'Which rule reflects a point across the x-axis?', ['(x, y) → (x, −y)', '(x, y) → (−x, y)', '(x, y) → (y, x)', '(x, y) → (−x, −y)'], 'Across the x-axis, up and down swap, so y changes sign.'],
['rules', 'Which rule reflects a point across the line y = −x?', ['(x, y) → (−y, −x)', '(x, y) → (y, x)', '(x, y) → (−y, x)', '(x, y) → (y, −x)'], 'Swap the coordinates and change both signs. Check: (1, 0) lands on (0, −1), which is on the other side of y = −x.'],
['rules', 'Which rule reflects a point across the horizontal line y = 3?', ['(x, y) → (x, 6 − y)', '(x, y) → (x, 3 − y)', '(x, y) → (6 − x, y)', '(x, y) → (x, y − 6)'], 'Across y = k: (x, 2k − y). Check: (0, 3) stays put and (0, 0) goes to (0, 6).'],
['rules', 'The rule (x, y) → (y, −x) is a rotation of', ['90° clockwise about the origin', '90° counterclockwise about the origin', '180° about the origin', '270° clockwise about the origin'], 'Test (0, 1) → (1, 0): a quarter turn clockwise. (Same as 270° counterclockwise.)'],
['rules', 'A rotation of 360° about the origin maps (x, y) to', ['(x, y)', '(−x, −y)', '(y, x)', '(−y, x)'], 'A full turn brings every point back to where it started.'],
['rules', 'Which rule translates a figure 5 units left and 2 units down?', ['(x, y) → (x − 5, y − 2)', '(x, y) → (x + 5, y − 2)', '(x, y) → (x − 2, y − 5)', '(x, y) → (x − 5, y + 2)'], 'Left subtracts from x; down subtracts from y.'],
['apply', 'Rotate (−3, −7) 180° about the origin.', ['(3, 7)', '(−3, 7)', '(7, 3)', '(3, −7)'], '(−x, −y) = (3, 7).'],
['apply', 'Rotate (6, 1) 90° clockwise about the origin.', ['(1, −6)', '(−1, 6)', '(−6, −1)', '(6, −1)'], '(y, −x) = (1, −6).'],
['apply', 'Reflect (5, −2) across the y-axis.', ['(−5, −2)', '(5, 2)', '(−2, 5)', '(−5, 2)'], 'Only x changes sign.'],
['apply', 'Reflect (−4, 9) across the line y = x.', ['(9, −4)', '(4, −9)', '(−9, 4)', '(−4, −9)'], 'Swap the coordinates.'],
['apply', 'Reflect (1, 5) across the vertical line x = −2.', ['(−5, 5)', '(−3, 5)', '(1, −9)', '(5, 5)'], '(2k − x, y) = (−4 − 1, 5) = (−5, 5). (1 is 3 units right of x = −2, so its image is 3 units left: −5.)'],
['apply', 'A′ = (2, −3) is the image of A after (x, y) → (x + 4, y − 6). What was A?', ['(−2, 3)', '(6, −9)', '(−2, −9)', '(6, 3)'], 'Undo the translation: (2 − 4, −3 + 6) = (−2, 3).'],
['apply', 'Translate (−1, 4) by (x, y) → (x + 6, y − 9), then reflect across the x-axis. Where does it end up?', ['(5, 5)', '(5, −5)', '(−5, 5)', '(7, 13)'], 'Translate: (5, −5). Reflect across the x-axis: (5, 5).'],
['identify', 'A(1, 4) → A′(−1, −4) and B(3, 2) → B′(−3, −2). What transformation is this?', ['A rotation 180° about the origin', 'A reflection across the x-axis', 'A reflection across the y-axis', 'A reflection across the line y = −x'], 'Both coordinates change sign: (−x, −y).'],
['identify', 'A(2, 5) → A′(−5, 2) and B(−1, 3) → B′(−3, −1). What transformation is this?', ['A rotation 90° counterclockwise about the origin', 'A rotation 90° clockwise about the origin', 'A reflection across the line y = x', 'A reflection across the y-axis'], '(−y, x) fits both: (2, 5) → (−5, 2) and (−1, 3) → (−3, −1).'],
['identify', 'A(3, 1) → A′(3, −5) and B(0, 4) → B′(0, −2). What transformation is this?', ['A translation 6 units down', 'A reflection across the x-axis', 'A translation 6 units up', 'A reflection across y = −2'], 'Every point moved straight down 6. (A reflection across y = −2 would send B(0, 4) to (0, −8).)'],
['identify', 'A transformation keeps the orientation (vertex order) and moves every point the same distance in the same direction. What is it?', ['A translation', 'A rotation', 'A reflection', 'A dilation'], 'That is the definition of a translation.'],
['identify', 'A figure and its image are mirror images across a line. What is the transformation?', ['A reflection', 'A rotation', 'A translation', 'A dilation'], 'A reflection flips the figure across a line of reflection.'],
['identify', 'Which point stays in place under a rotation of 90° about the origin?', ['(0, 0)', '(1, 1)', '(1, 0)', 'No point stays in place'], 'The center of rotation is the only fixed point.'],
['compose', 'Reflect across y = 1, then across y = 5. What single transformation is this?', ['A translation 8 units up', 'A translation 4 units up', 'A translation 8 units down', 'A reflection across y = 3'], 'Parallel lines 4 apart → translation of 2 · 4 = 8, from y = 1 toward y = 5 (up).'],
['compose', 'Reflect across the x-axis, then across the y-axis. What single transformation is this?', ['A rotation 180° about the origin', 'A translation', 'A reflection across y = x', 'A rotation 90° about the origin'], '(x, −y) then (−x, −y): that is the 180° rotation rule. The axes meet at 90°, so 2 · 90° = 180°.'],
['compose', 'Two lines of reflection meet at a 35° angle. Reflecting across one and then the other is a rotation of', ['70°', '35°', '17.5°', '145°'], 'The rotation angle is twice the angle between the lines.'],
['compose', 'Rotate 90° counterclockwise about the origin, then rotate another 90° counterclockwise. What single rule is this?', ['(x, y) → (−x, −y)', '(x, y) → (−y, x)', '(x, y) → (y, −x)', '(x, y) → (x, y)'], 'Two quarter turns make a half turn: 180°.'],
['compose', 'Translate (x, y) → (x + 2, y), then reflect across the y-axis. What single rule is this?', ['(x, y) → (−x − 2, y)', '(x, y) → (−x + 2, y)', '(x, y) → (x − 2, y)', '(x, y) → (−x, y + 2)'], 'Step 1 gives (x + 2, y). The reflection changes the sign of the whole x: −(x + 2) = −x − 2.'],
['compose', 'Does the order matter for "reflect across the y-axis" and "translate 3 units up"?', ['No, both orders give (−x, y + 3)', 'Yes, the results are different', 'Only if the figure is a triangle', 'Only if the figure crosses the y-axis'], 'Reflect then translate: (−x, y + 3). Translate then reflect: (−x, y + 3). The same here because the translation is parallel to the mirror line.'],
['compose', 'Does the order matter for "reflect across the y-axis" and "translate 3 units right"?', ['Yes: one order gives (−x + 3, y) and the other gives (−x − 3, y)', 'No, both give (−x + 3, y)', 'No, both give (−x − 3, y)', 'No, translations and reflections always commute'], 'Reflect then translate: (−x + 3, y). Translate then reflect: (−(x + 3), y) = (−x − 3, y).'],
['compose', 'The rule (x, y) → (x + 5, −y) is a', ['glide reflection', 'rotation', 'translation', 'dilation'], 'It reflects across the x-axis and slides along it.'],
['congruence', '△ABC ≅ △PQR. Which side is congruent to BC?', ['QR', 'PQ', 'PR', 'RP'], 'Match the letters in order: B → Q and C → R.'],
['congruence', 'Which sequence does NOT always map a figure onto a congruent figure?', ['A dilation by a factor of 2, then a translation', 'A rotation, then a reflection', 'Two reflections', 'A translation, then a rotation'], 'Any dilation with a factor other than 1 changes the size.'],
['congruence', '△ABC maps onto △DEF with one rigid motion, and the vertex order of △DEF goes the opposite way around. Which motion could NOT be the one used?', ['A rotation', 'A reflection across the y-axis', 'A reflection across the line y = x', 'A reflection across the x-axis'], 'A rotation keeps orientation; only an odd number of reflections reverses it.'],
['congruence', 'After a 90° rotation, a segment that was 7 units long is', ['7 units long', '14 units long', '3.5 units long', 'a different length depending on its position'], 'Rotations are rigid motions: lengths do not change.'],
['congruence', 'Is "translate 2 right, then rotate 180° about the origin" enough to prove two triangles congruent if it maps one exactly onto the other?', ['Yes, both steps are rigid motions', 'No, a rotation changes the size', 'No, you need a reflection too', 'Only if the triangles are right triangles'], 'Any sequence of rigid motions that maps one figure onto the other proves they are congruent.'],
['congruence', 'A(−3, 4), B(−4, 2), C(−2, 2) map onto F(1, −4), E(−1, −5), D(−1, −3) (A→F, B→E, C→D). Which two steps work?', ['Rotate 90° clockwise about the origin, then translate 3 left', 'Reflect across the x-axis, then translate 4 right', 'Rotate 180°, then translate 2 left', 'Rotate 90° counterclockwise, then translate 2 down'], 'Rotating 90° clockwise, (y, −x), sends A(−3, 4) → (4, 3)... check the rule against all three: A → (4, 3) → translate 3 left → (1, 3)? Not F. Try it in the lab tab: the correct pair must send all three vertices exactly.']
];
/* the last question's numbers are fixed up below so it is always correct */
{
  const A = [[-3, 4], [-4, 2], [-2, 2]], step1 = BASIC[6][1], sh = [-3, -1], out = A.map(p => { const q = apply(step1, p); return [q[0] + sh[0], q[1] + sh[1]]; });
  Q[Q.length - 1] = ['congruence', `A(−3, 4), B(−4, 2), C(−2, 2) map onto F${pt(out[0])}, E${pt(out[1])}, D${pt(out[2])}, with A → F, B → E, C → D. Which two steps work?`,
    ['Rotate 90° clockwise about the origin, then translate 3 left and 1 down', 'Reflect across the x-axis, then translate 3 left and 1 down', 'Rotate 90° counterclockwise about the origin, then translate 3 left and 1 down', 'Rotate 180° about the origin, then translate 3 left and 1 down'],
    `Rotating 90° clockwise, (y, −x), sends A(−3, 4) → (4, 3), then 3 left and 1 down → F${pt(out[0])}. Check B: (2, 4) → ${pt(out[1])} ✓. Single rule: ${rule(then(step1, T(1, 0, 0, 1, -3, -1)))}.`,
    g([pre(A), img(out, ['F', 'E', 'D'])])];
}

for (const s of ['The rule (x, y) → (−x, y + 1) can', 'The rule (x, y) → (x − 2, −y) can', 'The rule (x, y) → (−x + 2, −y) can', 'The rule (x, y) → (y − 1, x + 2) can'])
  C.flagQ(Q, s, 'more than one pair of steps can be correct for review #18–#21 (for example, translating first works too if the translation is adjusted). Ask how your teacher wants these written.');

const ROT_REF = BASIC;
const GENS = [
['apply', r => {
  const [name, t] = pk(r, ROT_REF), p = [ri(r, -8, 8), ri(r, -8, 8)];
  if (!p[0] || !p[1] || Math.abs(p[0]) === Math.abs(p[1])) return GENS[0][1](r);
  const others = ROT_REF.filter(x => x[1] !== t).map(x => pt(apply(x[1], p)));
  return [`Apply ${name} to the point ${pt(p)}. Where does it land?`, C.distinct4(pt(apply(t, p)), others, r), `${name[0].toUpperCase() + name.slice(1)} uses ${rule(t)}, so ${pt(p)} → ${pt(apply(t, p))}.`];
}],
['apply', r => {
  const a = ri(r, -6, 6), b = ri(r, -6, 6), p = [ri(r, -6, 6), ri(r, -6, 6)], t = T(1, 0, 0, 1, a, b);
  if (!a || !b) return GENS[1][1](r);
  return [`Apply ${rule(t)} to the point ${pt(p)}.`, C.distinct4(pt([p[0] + a, p[1] + b]), [pt([p[0] - a, p[1] - b]), pt([p[0] + b, p[1] + a]), pt([p[0] + a, p[1] - b]), pt([p[0] - a, p[1] + b])], r), `Add ${n2s(a)} to x and ${n2s(b)} to y: ${pt([p[0] + a, p[1] + b])}.`];
}],
['identify', r => {
  const choice = r() < .25 ? trans(ri(r, -5, 5) || 3, ri(r, -5, 5) || -2) : pk(r, ROT_REF);
  const base = [[ri(r, 1, 3), ri(r, 1, 3)], [ri(r, 4, 6), ri(r, 4, 6)], [ri(r, 4, 6), ri(r, 0, 2)]];
  if (base.some(p => p[0] === p[1])) return GENS[2][1](r);
  const out = base.map(p => apply(choice[1], p));
  const names = ROT_REF.map(x => x[0]).concat([trans(-3, -1)[0], trans(2, -4)[0]]);
  return [`Which transformation maps the solid △ABC onto the dashed △A′B′C′?`, C.distinct4(choice[0][0].toUpperCase() + choice[0].slice(1), names.map(n => n[0].toUpperCase() + n.slice(1)), r),
    `A${pt(base[0])} → A′${pt(out[0])}, B${pt(base[1])} → B′${pt(out[1])} and C${pt(base[2])} → C′${pt(out[2])} all fit ${rule(choice[1])}.`, g([pre(base), img(out)])];
}],
['compose', r => {
  let h = ri(r, -6, 6), k = ri(r, -6, 6); if (h === k) k = h + ri(r, 1, 5);
  const vert = r() < .5, d = 2 * (k - h), ax = vert ? 'x' : 'y', dir = vert ? (d > 0 ? 'right' : 'left') : (d > 0 ? 'up' : 'down'), opp = { right: 'left', left: 'right', up: 'down', down: 'up' }[dir];
  return [`Reflect across the line ${ax} = ${n2s(h)}, then across ${ax} = ${n2s(k)}. What single transformation is this?`, C.distinct4(`A translation ${Math.abs(d)} units ${dir}`, [`A translation ${Math.abs(d)} units ${opp}`, `A translation ${Math.abs(d / 2)} unit${Math.abs(d / 2) === 1 ? '' : 's'} ${dir}`, `A reflection across ${ax} = ${n2s((h + k) / 2)}`, `A translation ${Math.abs(h + k) * 2 || 3} units ${dir}`, `A translation ${Math.abs(d) * 2} units ${dir}`], r),
    `Parallel mirrors make a translation of twice the gap: the lines are ${Math.abs(k - h)} apart, so the figure moves 2 · ${Math.abs(k - h)} = ${Math.abs(d)} units ${dir} (from the first line toward the second).`];
}],
['compose', r => {
  const s1 = pk(r, ROT_REF), a = ri(r, -5, 5) || 2, b = ri(r, -5, 5) || -3, s2 = trans(a, b), first = r() < .5;
  const [A, B] = first ? [s1, s2] : [s2, s1], comb = then(A[1], B[1]), rev = then(B[1], A[1]);
  const wrong = [rev, then(A[1], T(1, 0, 0, 1, -a, -b)), then(T(1, 0, 0, 1, -a, -b), A[1]), then(s1[1], T(1, 0, 0, 1, b, a))].map(rule).concat([rule(B[1]), rule(A[1]), rule(then(s1[1], T(1, 0, 0, 1, -b, -a))), rule(then(s1[1], T(1, 0, 0, 1, a, -b)))]);
  return [`Do ${A[0]}, then ${B[0]}. What single rule does the same thing?`, C.distinct4(rule(comb), wrong, r), `Step 1 is ${rule(A[1])}. Plug that point into step 2, ${rule(B[1])}: ${rule(comb)}.${rule(rev) !== rule(comb) ? ' Doing the steps in the other order gives ' + rule(rev) + ', so order matters here.' : ''}`];
}],
['compose', r => {
  const p = [ri(r, -6, 6), ri(r, -6, 6)], s1 = pk(r, ROT_REF), s2 = trans(ri(r, -4, 4) || 1, ri(r, -4, 4) || -2), q = apply(then(s1[1], s2[1]), p);
  return [`Point P${pt(p)} goes through ${s1[0]}, then ${s2[0]}. Where does it end up?`, C.distinct4(pt(q), [pt(apply(then(s2[1], s1[1]), p)), pt(apply(s1[1], p)), pt(apply(s2[1], p)), pt([q[0], -q[1]]), pt([-q[0], q[1]]), pt([q[1], q[0]])], r),
    `Step 1: ${pt(p)} → ${pt(apply(s1[1], p))}. Step 2: → ${pt(q)}.`];
}]
];

const EXPLORE = `<h2>Transformation lab</h2>
<p class="muted">Pick up to two steps. The dashed triangle is the final image; the rule for each step and the single combined rule are shown on the right.</p>
<div class="grid2"><div class="panel" id="xFig"></div>
<div class="panel soft"><label for="x1" style="font-weight:700">Step 1</label><select id="x1"></select>
<label for="x2" style="font-weight:700;display:block;margin-top:12px">Step 2</label><select id="x2"></select>
<div class="sliders"><label for="xa">Translation in step 2: right/left <span id="xav"></span></label><input id="xa" type="range" min="-6" max="6" value="0"><label for="xb">up/down <span id="xbv"></span></label><input id="xb" type="range" min="-6" max="6" value="0"></div>
<div id="xMsg" aria-live="polite" style="margin-top:12px"></div></div></div>`;

GEOH.units.push({
  icon: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M8 50L22 22L30 50Z"/><path d="M36 30L56 22L50 44Z" stroke-dasharray="4 4"/><path d="M24 14C34 6 46 8 52 16"/><path d="M52 8v8h-8"/></g></svg>',
  id: 'transform', num: '3', group: 'Unit 3', color: '#7c3aed', title: 'Transformations', date: '2026-10-30',
  summary: 'Coordinate rules for translations, rotations and reflections; naming a transformation from a picture; compositions; congruence with rigid motions.',
  goals: ['Write and apply the rule for any translation, rotation about the origin or reflection', 'Name the transformation that maps a figure onto its image', 'Find the single transformation that replaces two reflections', 'Split a single rule into two steps, and combine two steps into one rule', 'Use two rigid motions to show two triangles are congruent'],
  topics: { rules: 'Coordinate rules', apply: 'Applying rules', identify: 'Naming transformations', compose: 'Compositions', congruence: 'Congruence by rigid motions' },
  flags: [
    '<b>Rotation direction:</b> the app treats a rotation with no direction as counterclockwise, which is the usual convention. If a test question just says "rotate 90°", check which way your teacher means.',
    '<b>Review #18–#21 (write a rule as two steps):</b> there is usually more than one right answer. The app shows one; ask whether the teacher wants a specific order.',
    '<b>Review #1–#14 graphs:</b> the scanned triangles were hard to read exactly, so the app uses its own coordinates for the same kinds of questions.'],
  lessons: LESSONS, teach: TEACH, cards: CARDS, questions: Q, gens: GENS,
  explore: { label: 'Transformation lab', html: EXPLORE, init() {
    const S1 = [['none', T(1, 0, 0, 1)], ...BASIC];
    const S2 = [['no turn or flip (translate only)', T(1, 0, 0, 1)], ...BASIC];
    $('#x1').innerHTML = S1.map((s, i) => `<option value="${i}"${i === 2 ? ' selected' : ''}>${s[0]}</option>`).join('');
    $('#x2').innerHTML = S2.map((s, i) => `<option value="${i}">${s[0]}</option>`).join('');
    const draw = () => {
      const a = +$('#xa').value, b = +$('#xb').value, t1 = S1[+$('#x1').value][1], t2 = then(S2[+$('#x2').value][1], T(1, 0, 0, 1, a, b)), all = then(t1, t2);
      $('#xav').textContent = a; $('#xbv').textContent = b;
      const out = TRI0.map(p => apply(all, p)), mid = TRI0.map(p => apply(t1, p));
      const polys = [pre(TRI0)]; if (+$('#x1').value) polys.push({ p: mid, labels: ['', '', ''], dash: true, color: '#94a3b8' }); polys.push(img(out, ['A″', 'B″', 'C″']));
      $('#xFig').innerHTML = F.grid({ r: 10, size: 340, polys, aria: 'Triangle ABC and its image' });
      $('#xMsg').innerHTML = `<p><b>Step 1:</b> ${rule(t1)}</p><p><b>Step 2:</b> ${rule(t2)}</p><div class="eq">${rule(all)}</div><p class="muted">A(−2, 3) → A″${pt(out[0])}. Swap the two steps to see if the order matters.</p>`;
    };
    ['#x1', '#x2'].forEach(s => { $(s).onchange = draw; }); ['#xa', '#xb'].forEach(s => { $(s).oninput = draw; }); draw();
  } }
});
})();
