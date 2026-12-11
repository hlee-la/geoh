/* GeoH unit 1: Tools of geometry, logic & sequences (matches the class Unit 1 Review):
   naming points, lines, planes, rays and angles; conditionals, converses, counterexamples and definitions;
   arithmetic and geometric sequences; midpoints and segment addition; angle bisectors; two-column algebraic proofs. */
(() => {
const $ = s => document.querySelector(s);
const F = window.GEOFIG, C = window.GEOH_CORE;
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pk = (r, a) => a[Math.floor(r() * a.length)];
const nz = (r, a, b) => { let v = 0; while (!v) v = ri(r, a, b); return v; };
const sgn = (k, x = 'x') => k === 0 ? '' : (k < 0 ? ' − ' : ' + ') + (Math.abs(k) === 1 && x ? '' : Math.abs(k)) + x;
const lin = (a, b) => `${a === 1 ? '' : a === -1 ? '−' : a}x${b ? (b < 0 ? ' − ' + -b : ' + ' + b) : ''}`;
const num = v => (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 4 });

/* figure for the naming questions (matches the review's diagram: plane g, line XYZ, line PY, point N) */
const PLANE = `<svg viewBox="0 0 340 200" class="qsvg" role="img" aria-label="Plane g containing points X, Y, Z and N; line through P and Y crosses the plane at Y">
<defs><marker id="pa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<path d="M70 70H320L270 150H20Z" fill="color-mix(in srgb,var(--acc) 12%,transparent)" stroke="currentColor" stroke-width="2"/>
<path d="M40 112L300 100" stroke="currentColor" stroke-width="2.2" marker-start="url(#pa)" marker-end="url(#pa)"/>
<path d="M160 12V190" stroke="currentColor" stroke-width="2.2" marker-start="url(#pa)" marker-end="url(#pa)"/>
<circle cx="100" cy="109" r="4" fill="currentColor"/><circle cx="160" cy="106.5" r="4" fill="currentColor"/><circle cx="240" cy="103" r="4" fill="currentColor"/><circle cx="160" cy="40" r="4" fill="currentColor"/><circle cx="200" cy="132" r="4" fill="currentColor"/>
${F.txt(100, 97, 'X', { it: 1 })}${F.txt(174, 96, 'Y', { it: 1 })}${F.txt(240, 92, 'Z', { it: 1 })}${F.txt(146, 40, 'P', { it: 1 })}${F.txt(214, 136, 'N', { it: 1, a: 'start' })}${F.txt(296, 88, 'g', { it: 1 })}</svg>`;

const LESSONS = [
['naming', '1. Points, lines, planes, rays and angles', `${PLANE}<ul><li>A <b>line</b> is named by any two of its points in either order: line XY = line YZ = line ZX. A <b>segment</b> XY has two endpoints and can be named XY or YX.</li><li>A <b>ray</b> starts at its endpoint and goes forever one way. Ray YZ starts at Y. The <b>first letter is always the endpoint</b>; the second is any other point on it. So ray ZY = ray ZX (both start at Z and go toward Y and X), but ray ZY ≠ ray YZ.</li><li>An <b>angle</b> is named by its vertex in the middle (∠YZP = ∠PZY), or by the vertex alone (∠Z) only when no other angle shares that vertex.</li><li><b>Collinear</b> = on one line. <b>Coplanar</b> = on one plane. Any 3 points are coplanar, and a line plus one point off it lie in exactly one plane. So P, X, Y, Z are coplanar (X, Y, Z are on one line), even though P is not in plane g.</li><li>Two lines meet at a <b>point</b>; two planes meet in a <b>line</b>.</li></ul>`, 'For rays, the endpoint letter comes first and never moves. For angles, the vertex letter goes in the middle.'],
['logic', '2. Conditionals, converses and counterexamples', `<ul><li><b>Conditional</b>: If <i>p</i>, then <i>q</i>. <i>p</i> = hypothesis, <i>q</i> = conclusion.</li><li><b>Converse</b>: switch them. If <i>q</i>, then <i>p</i>.</li><li><b>Inverse</b>: negate both. If not <i>p</i>, then not <i>q</i>. <b>Contrapositive</b>: switch and negate. If not <i>q</i>, then not <i>p</i>. A conditional and its contrapositive are always both true or both false.</li><li>A statement is <b>false</b> if you can find one <b>counterexample</b>: a case where the hypothesis is TRUE but the conclusion is FALSE.</li><li>Counterexample to "If you're a math teacher, then you are 36": a 43-year-old math teacher. (A 43-year-old who is not a math teacher is <i>not</i> a counterexample: the hypothesis must be true.)</li><li>A <b>biconditional</b> (<i>p</i> if and only if <i>q</i>) is true only when the conditional AND its converse are both true.</li><li>A good <b>definition</b> is a true biconditional: it works both ways. "A triangle has more than 2 sides" is true, but "more than 2 sides → triangle" is false (a square), so it is not a definition.</li></ul>`, 'To decide if a statement is a definition, test BOTH directions. One false direction means it is not a definition.'],
['sequences', '3. Arithmetic and geometric sequences', `<ul><li><b>Arithmetic</b>: add the same <b>common difference d</b> each time. Explicit formula: <b>aₙ = a₁ + d(n − 1)</b>, or from any known term <b>aₙ = aₖ + d(n − k)</b>.</li><li>Find d from two terms: <b>d = (aₖ − aⱼ) ÷ (k − j)</b>. Example: a₁₂ = 913, a₁₇ = −23,153.7 → 5d = −24,066.7 → d = −4,813.34, so aₙ = 913 − 4,813.34(n − 12).</li><li><b>Geometric</b>: multiply by the same <b>common ratio r</b> each time. Explicit formula: <b>aₙ = a₁ · rⁿ⁻¹</b>, or <b>aₙ = aₖ · rⁿ⁻ᵏ</b>.</li><li>Find r from two terms: <b>r^(k − j) = aₖ ÷ aⱼ</b>. Example: a₇ = −31, a₉ = −1,252,431 → r² = 40,401 → <b>r = ±201</b>. Both work, so aₙ = −31 · 201ⁿ⁻⁷ or aₙ = −31 · (−201)ⁿ⁻⁷.</li><li>Careful: in a geometric sequence you <b>divide</b> terms, you do not subtract them. Two steps apart means r is <b>squared</b>, so take a square root (±).</li></ul>`, 'Arithmetic: subtract and divide by the number of steps. Geometric: divide and take the root. An even number of steps gives ± answers.'],
['segments', '4. Midpoints and segment addition', `${F.seg([[0, 'A', '3'], [0.375, 'B', '4'], [0.875, 'C', '1'], [1, 'D']])}<ul><li><b>Segment Addition Postulate</b>: if B is between A and C, then <b>AB + BC = AC</b>. Above: AD = 3 + 4 + 1 = 8.</li><li><b>Midpoint</b>: M is the midpoint of LN if M is on LN and <b>LM = MN</b> (so LM = ½LN).</li><li><b>Midpoint formula</b>: M = ((x₁ + x₂)/2, (y₁ + y₂)/2). Missing endpoint: double the midpoint and subtract the known endpoint.</li><li>With variables, set the two halves equal and solve. If you get a quadratic, <b>check every answer</b>: a length can't be negative or zero. Example: LM = −6x² − 10x + 20, MN = −3x → 6x² + 7x − 20 = 0 → x = 4/3 or x = −5/2. x = 4/3 makes MN = −4, so only <b>x = −5/2</b> works.</li><li>Midpoint with letters: M(a² + 4a, 3b), N(15, −1), midpoint (−2a, b²): set (a² + 4a + 15)/2 = −2a → a = −3 or −5; (3b − 1)/2 = b² → b = 1 or ½.</li></ul>`, 'Quadratic answer? Plug each x back in. Throw out any that make a length negative or zero.'],
['angles', '5. Angle addition and angle bisectors', `${F.rays([[100, 'A'], [70, 'B'], [45, 'J'], [18, 'C']], { arcs: [[1, 2, '30°']], aria: 'Rays DA, DB, DJ and DC from D' })}<ul><li><b>Angle Addition Postulate</b>: if B is in the interior of ∠ADC, then <b>m∠ADB + m∠BDC = m∠ADC</b>.</li><li>A ray <b>bisects</b> an angle if it splits it into <b>two congruent angles</b>. Each half is ½ of the whole.</li><li>Work from the inside out: DJ bisects ∠BDC and m∠JDB = 30°, so m∠BDC = 60°. DB bisects ∠ADC, so m∠ADC = 2 · 60° = <b>120°</b>.</li><li><b>Right</b> angle = 90°, <b>acute</b> &lt; 90°, <b>obtuse</b> between 90° and 180°, <b>straight</b> = 180°.</li></ul>`, 'Bisect = cut into 2 equal halves. Each half doubles to get the whole.'],
['proofs', '6. Two-column algebraic proofs', `<ul><li>Every step needs a <b>statement</b> and a <b>reason</b>. Start with the <b>Given</b>; end with what you are asked to <b>Prove</b>.</li><li><b>Properties of equality</b>: Addition, Subtraction, Multiplication, Division (do the same to both sides); <b>Substitution</b> (replace a value with an equal one); <b>Distributive</b>; <b>Reflexive</b> (a = a); <b>Symmetric</b> (if a = b then b = a); <b>Transitive</b> (if a = b and b = c then a = c).</li><li>Geometry reasons: <b>Segment Addition Postulate</b>, <b>Angle Addition Postulate</b>, <b>Definition of midpoint</b> (midpoint → equal halves), <b>Definition of angle bisector</b> (bisector → congruent halves), <b>Definition of congruent</b> (≅ ↔ equal measures).</li><li>Example (#9): Given m∠FGE = 64°, m∠FGH = 128°, GE inside ∠FGH. Angle Addition: m∠FGE + m∠EGH = m∠FGH → substitution: 64 + m∠EGH = 128 → subtraction: m∠EGH = 64° → m∠FGE = m∠EGH (transitive/substitution) → ∠FGE ≅ ∠EGH (def. of ≅) → GE bisects ∠FGH (def. of angle bisector).</li><li>Example (#10): with y = ⅓x, AB = 5x + 3, BC = 13y + x, AC = 32y: AB + BC = AC → 5x + 3 + 16x/3 = 32x/3 → x = 9, so AB = 48 = BC → B is the midpoint (def. of midpoint).</li></ul>`, 'The last line of a proof is the Prove statement, and its reason is usually a definition.']];

/* Learn tab: a worked example (revealed one step at a time) and two quick checks per lesson topic */
const TEACH = {
  naming: { ex: ['Name it two ways', 'In the plane-g diagram, give two names for ray ZY and two for ∠YZP.', ['A ray starts at its endpoint, so Z must come first.', 'Ray ZY passes through Y and then X, so ray ZY = ray ZX.', 'An angle keeps its vertex in the middle: ∠YZP = ∠PZY.', 'X is on the same ray from Z as Y, so ∠YZP = ∠XZP too.'], 'Ray ZY = ray ZX; ∠YZP = ∠PZY = ∠XZP'],
    check: [['Which ray is the same as ray XY in the diagram?', ['Ray XZ', 'Ray YX', 'Ray ZX', 'Line XY'], 'Both start at X and head through Y toward Z.'], ['Are P, X and Z coplanar?', ['Yes: any three points lie in one plane', 'No, because P is not in plane g', 'Only if they are collinear', 'Never'], 'Any three points are coplanar, even if they are not all in plane g.']] },
  logic: { ex: ['Test both directions', '"If a number ends in 0, then it is divisible by 5." Is it a good definition?', ['Hypothesis: a number ends in 0. Conclusion: it is divisible by 5. True.', 'Converse: "If a number is divisible by 5, then it ends in 0."', 'Look for a counterexample to the converse: 15 is divisible by 5 but ends in 5.', 'One direction is false, so the biconditional is false.'], 'Not a definition: the converse is false (15).'],
    check: [['Which is a counterexample to "If x² > 0, then x > 0"?', ['x = −3', 'x = 3', 'x = 0', 'x = ½'], 'x = −3 makes x² = 9 > 0 (hypothesis true) but x > 0 is false.'], ['What is the converse of "If an angle measures 90°, then it is a right angle"?', ['If an angle is a right angle, then it measures 90°', 'If an angle does not measure 90°, then it is not a right angle', 'If an angle is not a right angle, then it does not measure 90°', 'An angle measures 90° only if it is acute'], 'Switch the hypothesis and the conclusion.']] },
  sequences: { ex: ['Two terms of a geometric sequence', 'A geometric sequence has a₄ = 6 and a₆ = 54. Find r and the explicit formula.', ['From a₄ to a₆ is 2 steps, so a₆ = a₄ · r².', 'r² = 54 ÷ 6 = 9.', 'Even power, so r = 3 or r = −3.', 'Point form: aₙ = 6 · 3ⁿ⁻⁴ or aₙ = 6 · (−3)ⁿ⁻⁴.'], 'r = ±3; aₙ = 6 · (±3)ⁿ⁻⁴'],
    check: [['An arithmetic sequence has a₃ = 11 and a₈ = 31. What is d?', ['4', '20', '5', '6.2'], '(31 − 11) ÷ (8 − 3) = 20 ÷ 5 = 4.'], ['A geometric sequence has a₁ = 2 and a₄ = −54. What is r?', ['−3 only', '3 or −3', '−27', '−18'], 'r³ = −54 ÷ 2 = −27, so r = −3. An odd power has one real root.']] },
  segments: { ex: ['Midpoint with algebra', 'M is the midpoint of AB, AM = 4x − 1 and MB = 2x + 9. Find AB.', ['Midpoint means the two halves are equal: 4x − 1 = 2x + 9.', 'Solve: 2x = 10, so x = 5.', 'AM = 4(5) − 1 = 19, and MB = 2(5) + 9 = 19. ✓', 'AB = AM + MB = 38.'], 'AB = 38'],
    check: [['What is the midpoint of (−4, 6) and (2, −2)?', ['(−1, 2)', '(−3, 4)', '(−2, 4)', '(1, −2)'], '((−4 + 2)/2, (6 − 2)/2) = (−1, 2).'], ['B is between A and C, AB = x + 3, BC = 2x and AC = 21. Find BC.', ['12', '6', '9', '21'], 'x + 3 + 2x = 21 → x = 6, so BC = 12.']] },
  angles: { ex: ['Bisector algebra', 'BD bisects ∠ABC, m∠ABD = (3x + 5)° and m∠ABC = (8x − 10)°. Find m∠ABC.', ['A bisector makes the whole twice the half: 2(3x + 5) = 8x − 10.', '6x + 10 = 8x − 10, so 2x = 20 and x = 10.', 'm∠ABC = 8(10) − 10 = 70°.', 'Check: the half is 3(10) + 5 = 35°, and 2 · 35 = 70. ✓'], 'm∠ABC = 70°'],
    check: [['B is inside ∠ADC, m∠ADB = 40° and m∠BDC = 35°. Find m∠ADC.', ['75°', '5°', '40°', '150°'], 'Angle Addition: 40 + 35 = 75.'], ['A ray bisects a 130° angle. What is each half?', ['65°', '130°', '260°', '50°'], '130 ÷ 2 = 65.']] },
  proofs: { ex: ['A short algebraic proof', 'Given 2(x − 3) = 8. Prove x = 7.', ['1. 2(x − 3) = 8 — Given', '2. 2x − 6 = 8 — Distributive Property', '3. 2x = 14 — Addition Property of Equality', '4. x = 7 — Division Property of Equality'], 'Each line is one step with one reason.'],
    check: [['Which reason justifies "AB + BC = AC"?', ['Segment Addition Postulate', 'Definition of midpoint', 'Reflexive Property', 'Transitive Property'], 'Part + part = whole for a segment.'], ['From x ÷ 3 = 4 to x = 12, which property is used?', ['Multiplication Property of Equality', 'Division Property of Equality', 'Substitution Property', 'Distributive Property'], 'Multiply both sides by 3.']] }
};

const CARDS = [
['Collinear', 'Points that lie on the same line.'],
['Coplanar', 'Points or lines that lie in the same plane.'],
['Ray', 'Part of a line with one endpoint, going forever in one direction; named endpoint first.'],
['Conditional statement', 'If p, then q. p is the hypothesis, q is the conclusion.'],
['Converse', 'Switch the hypothesis and conclusion: If q, then p.'],
['Inverse', 'Negate both parts: If not p, then not q.'],
['Contrapositive', 'Switch and negate: If not q, then not p. Same truth value as the original.'],
['Counterexample', 'One case where the hypothesis is true but the conclusion is false.'],
['Biconditional', 'p if and only if q; true only when the conditional and its converse are both true.'],
['Definition (logic)', 'A true biconditional: the statement and its converse are both true.'],
['Arithmetic sequence', 'Add a common difference d: aₙ = a₁ + d(n − 1).'],
['Geometric sequence', 'Multiply by a common ratio r: aₙ = a₁ · rⁿ⁻¹.'],
['Segment Addition Postulate', 'If B is between A and C, then AB + BC = AC.'],
['Midpoint', 'The point that splits a segment into two congruent segments.'],
['Midpoint formula', '((x₁ + x₂)/2, (y₁ + y₂)/2)'],
['Angle Addition Postulate', 'If B is in the interior of ∠ADC, then m∠ADB + m∠BDC = m∠ADC.'],
['Angle bisector', 'A ray that divides an angle into two congruent angles.'],
['Substitution Property', 'If a = b, then b can replace a in any equation.'],
['Transitive Property', 'If a = b and b = c, then a = c.'],
['Reflexive Property', 'a = a (a segment or angle is congruent to itself).'],
['Symmetric Property', 'If a = b, then b = a.']
];

const Q = [
/* naming */
['naming', 'In the diagram, which is another name for ∠YZP?', ['∠PZY', '∠ZYP', '∠YPZ', '∠Y'], 'The vertex Z must stay in the middle: ∠YZP = ∠PZY. (It can also be ∠XZP, since X is on ray ZY.)', PLANE],
['naming', 'In the diagram, which is another name for ray ZY?', ['Ray ZX', 'Ray YZ', 'Ray XZ', 'Ray YX'], 'Ray ZY starts at Z and passes through Y and then X, so it is also ray ZX. The endpoint Z must come first.', PLANE],
['naming', 'In the diagram, which is NOT another name for line XY?', ['Ray XY', 'Line YZ', 'Line ZX', 'Line YX'], 'A line can be named by any two of its points in any order. A ray is only part of the line.', PLANE],
['naming', 'In the diagram, which group of 4 points is coplanar but NOT all in plane g?', ['P, X, Y, Z', 'N, X, Y, Z', 'P, N, X, Z', 'P, X, N, Y'], 'X, Y and Z are collinear, and a line plus one point (P) always lie in one plane. Any group with N and two of X, Y, Z already fixes plane g, and P is not in g.', PLANE],
['naming', 'In the diagram, where do line PY and plane g intersect?', ['At point Y', 'At point P', 'Along line XZ', 'They do not intersect'], 'The line pierces the plane at a single point, Y.', PLANE],
['naming', 'How many planes contain three non-collinear points?', ['Exactly one', 'Exactly two', 'Infinitely many', 'None'], 'Three points not on one line determine exactly one plane.'],
['naming', 'Two different planes intersect in a', ['line', 'point', 'plane', 'segment'], 'Like two walls meeting at a corner line.'],
['naming', 'Which name for segment XP is correct?', ['PX', 'Ray PX', 'Line PX', '∠XP'], 'A segment can be named by its two endpoints in either order.'],
/* logic */
['logic', 'What is the converse of "If you have $1 million in your bank account, then you can afford a $5 sandwich"?', ['If you can afford a $5 sandwich, then you have $1 million in your bank account', 'If you do not have $1 million, then you cannot afford a $5 sandwich', 'If you cannot afford a $5 sandwich, then you do not have $1 million', 'You have $1 million if and only if you can afford a $5 sandwich'], 'The converse switches the hypothesis and the conclusion.'],
['logic', 'Which is a counterexample to "If you can afford a $5 sandwich, then you have $1 million in your bank account"?', ['A person with $6 in the bank who can afford the sandwich', 'A person with $2 million who can afford the sandwich', 'A person with $3 who cannot afford the sandwich', 'A person with no bank account who cannot afford it'], 'A counterexample makes the hypothesis TRUE (can afford it) and the conclusion FALSE (not a millionaire).'],
['logic', 'Which is a counterexample to "If you are a math teacher, then you are 36 years old"?', ['A math teacher who is 43', 'A 36-year-old science teacher', 'A 43-year-old who is not a teacher', 'A 36-year-old math teacher'], 'The hypothesis (math teacher) must be true while the conclusion (36) is false.'],
['logic', '"If a shape has more than 2 sides, then it is a triangle." Which describes the statement and its converse?', ['Statement false, converse true', 'Statement true, converse false', 'Both true', 'Both false'], 'A square has more than 2 sides and is not a triangle. But every triangle has more than 2 sides, so the converse is true.'],
['logic', 'When is a statement a good definition?', ['When it and its converse are both true', 'When the statement is true, even if the converse is false', 'When the converse is true, even if the statement is false', 'When it has a counterexample'], 'A definition is a true biconditional: it must work both ways.'],
['logic', 'Of these, which can be written as a true biconditional (a definition)?', ['If an angle measures 90°, then it is a right angle', 'If a shape has 4 sides, then it is a square', 'If x² = 9, then x = 3', 'If two angles are vertical, then they are congruent'], 'Right angle ↔ 90° works both ways. A rectangle breaks the square one; x = −3 breaks the x² one; congruent angles need not be vertical.'],
['logic', 'What is the contrapositive of "If it is raining, then the ground is wet"?', ['If the ground is not wet, then it is not raining', 'If the ground is wet, then it is raining', 'If it is not raining, then the ground is not wet', 'It is raining if and only if the ground is wet'], 'Contrapositive = switch AND negate. It always has the same truth value as the original.'],
['logic', 'A conditional statement is true. Which related statement MUST also be true?', ['Its contrapositive', 'Its converse', 'Its inverse', 'Its biconditional'], 'The contrapositive is logically equivalent to the original. The converse and inverse may be false.'],
['logic', '"If you are lactose intolerant, then you cannot have food with lactose." Which is a counterexample?', ['A lactose-intolerant person who takes a lactase pill and eats ice cream', 'A vegan who avoids all dairy', 'A person who is not lactose intolerant and drinks milk', 'A lactose-intolerant person who avoids milk'], 'The person must be lactose intolerant (hypothesis true) and still have lactose (conclusion false).'],
/* sequences */
['sequences', 'An arithmetic sequence has a₁₂ = 913 and a₁₇ = −23,153.7. What is d?', ['−4,813.34', '−24,066.7', '−4,011.12', '4,813.34'], 'd = (−23,153.7 − 913) ÷ (17 − 12) = −24,066.7 ÷ 5 = −4,813.34.'],
['sequences', 'Using a₁₂ = 913 and d = −4,813.34, which is a correct explicit formula?', ['aₙ = 913 − 4,813.34(n − 12)', 'aₙ = 913 − 4,813.34n', 'aₙ = 913(−4,813.34)ⁿ⁻¹²', 'aₙ = −4,813.34 + 913(n − 12)'], 'Point form: aₙ = aₖ + d(n − k) with k = 12.'],
['sequences', 'A geometric sequence has a₇ = −31 and a₉ = −1,252,431. What are the possible values of r?', ['r = 201 or r = −201', 'r = 201 only', 'r = 626,200', 'r = 40,401'], 'a₉ = a₇ · r², so r² = −1,252,431 ÷ −31 = 40,401, and r = ±201. (Subtracting the terms is the arithmetic method and does not work here.)'],
['sequences', 'With a₇ = −31 and r = 201, which explicit formula is correct?', ['aₙ = −31 · 201ⁿ⁻⁷', 'aₙ = −31 + 201(n − 7)', 'aₙ = 201 · (−31)ⁿ⁻⁷', 'aₙ = −31 · 201ⁿ'], 'Geometric point form: aₙ = aₖ · rⁿ⁻ᵏ.'],
['sequences', 'What is the 8th term of a geometric sequence with a₇ = −31 and r = −201?', ['6,231', '−6,231', '−232', '170'], 'a₈ = a₇ · r = −31 · (−201) = 6,231.'],
['sequences', 'Which sequence is arithmetic?', ['7, 3, −1, −5, …', '2, 6, 18, 54, …', '1, 4, 9, 16, …', '5, −5, 5, −5, …'], 'It subtracts 4 every time (d = −4). The others multiply or follow a square pattern.'],
['sequences', 'In 3, −12, 48, −192, …, what is the common ratio?', ['−4', '4', '−15', '−9'], 'Each term is the previous one times −4.'],
/* segments */
['segments', 'A, B, C, D lie on a line in that order. AB = 3, BC = 4 and CD = 1. Find AD.', ['8', '7', '6', '12'], 'Segment Addition: AD = AB + BC + CD = 3 + 4 + 1 = 8.', F.seg([[0, 'A', '3'], [0.375, 'B', '4'], [0.875, 'C', '1'], [1, 'D']])],
['segments', 'M is the midpoint of LN, LM = −6x² − 10x + 20 and MN = −3x. Find all possible values of x.', ['x = −5/2 only', 'x = 4/3 only', 'x = 4/3 or x = −5/2', 'x = 5/2 only'], 'Set LM = MN: 6x² + 7x − 20 = 0 → (3x − 4)(2x + 5) = 0. x = 4/3 makes MN = −4 (impossible), so only x = −5/2 (MN = 7.5).'],
['segments', 'MN has endpoints M(a² + 4a, 3b) and N(15, −1), and its midpoint is (−2a, b²). What are the possible values of a?', ['a = −3 or a = −5', 'a = 3 or a = 5', 'a = −3 only', 'a = 1 or a = ½'], '(a² + 4a + 15)/2 = −2a → a² + 8a + 15 = 0 → (a + 3)(a + 5) = 0.'],
['segments', 'Using the same segment MN, what are the possible values of b?', ['b = 1 or b = ½', 'b = −1 or b = −½', 'b = 1 only', 'b = −3 or b = −5'], '(3b − 1)/2 = b² → 2b² − 3b + 1 = 0 → (2b − 1)(b − 1) = 0.'],
['segments', 'B is on AC with AB = 5x + 3, BC = 13y + x, AC = 32y and y = ⅓x. What is x?', ['9', '3', '27', '6'], 'BC = 13(x/3) + x = 16x/3 and AC = 32x/3. 5x + 3 + 16x/3 = 32x/3 → 15x + 9 + 16x = 32x → x = 9.'],
['segments', 'For that same segment (x = 9), why is B the midpoint of AC?', ['AB = 48 and BC = 48, so AB = BC', 'AC = 96, which is even', 'x = 9 is a whole number', 'B is between A and C'], 'Definition of midpoint: B is on AC and splits it into two equal parts (48 and 48).'],
['segments', 'The midpoint of PQ is (2, −1) and P = (−4, 5). What is Q?', ['(8, −7)', '(−1, 2)', '(−10, 11)', '(6, −6)'], 'Double the midpoint and subtract P: (4 − (−4), −2 − 5) = (8, −7).'],
/* angles */
['angles', 'DB bisects ∠ADC, DJ bisects ∠BDC and m∠JDB = 30°. Find m∠ADC.', ['120°', '60°', '90°', '150°'], 'm∠BDC = 2 · 30 = 60°. DB bisects ∠ADC, so m∠ADC = 2 · 60 = 120°.', F.rays([[100, 'A'], [70, 'B'], [45, 'J'], [18, 'C']], { arcs: [[1, 2, '30°']] })],
['angles', 'GE is inside ∠FGH, m∠FGE = 64° and m∠FGH = 128°. What is m∠EGH, and what does it show?', ['64°, so GE bisects ∠FGH', '64°, so ∠FGH is a right angle', '192°, so GE is outside', '32°, so GE bisects ∠FGE'], 'Angle Addition: 64 + m∠EGH = 128 → m∠EGH = 64° = m∠FGE, so the two halves are congruent.'],
['angles', 'An angle that measures 137° is', ['obtuse', 'acute', 'right', 'straight'], 'Between 90° and 180° is obtuse.'],
['angles', 'BD bisects ∠ABC. If m∠ABD = (4x + 6)° and m∠DBC = (6x − 10)°, what is m∠ABC?', ['76°', '38°', '8°', '52°'], '4x + 6 = 6x − 10 → x = 8. Each half is 38°, so the whole is 76°.'],
/* proofs */
['proofs', 'In a proof, "AB + BC = AC" follows from which reason?', ['Segment Addition Postulate', 'Definition of midpoint', 'Reflexive Property', 'Angle Addition Postulate'], 'It adds two parts of a segment to get the whole.'],
['proofs', 'Statement: "LM = MN". Reason: "M is the midpoint of LN (Given)". Which reason justifies LM = MN?', ['Definition of midpoint', 'Segment Addition Postulate', 'Transitive Property', 'Definition of angle bisector'], 'A midpoint splits a segment into two equal parts by definition.'],
['proofs', 'From 64 + m∠EGH = 128 to m∠EGH = 64, which property is used?', ['Subtraction Property of Equality', 'Substitution Property', 'Distributive Property', 'Reflexive Property'], 'Subtract 64 from both sides.'],
['proofs', 'From "m∠FGE + m∠EGH = m∠FGH" and "m∠FGE = 64", writing "64 + m∠EGH = m∠FGH" uses the', ['Substitution Property', 'Addition Property', 'Symmetric Property', 'Angle Addition Postulate'], 'You replaced m∠FGE with its equal value, 64.'],
['proofs', 'Which property says "If m∠1 = m∠2 and m∠2 = m∠3, then m∠1 = m∠3"?', ['Transitive Property', 'Reflexive Property', 'Symmetric Property', 'Addition Property of Equality'], 'Transitive: equal to the same thing means equal to each other.'],
['proofs', 'The last step of "Prove: GE bisects ∠FGH" should have which reason?', ['Definition of angle bisector', 'Angle Addition Postulate', 'Given', 'Subtraction Property'], 'Once the two halves are congruent, the definition of angle bisector finishes the proof.'],
['proofs', '"AB = AB" is justified by the', ['Reflexive Property', 'Symmetric Property', 'Transitive Property', 'Segment Addition Postulate'], 'Anything equals itself.'],
/* ---- added set ---- */
['naming', 'In the diagram, which three points are collinear?', ['X, Y, Z', 'P, Y, N', 'X, N, Z', 'P, X, Z'], 'X, Y and Z all lie on the same line in plane g.', PLANE],
['naming', 'In the diagram, which point is NOT in plane g?', ['P', 'N', 'Y', 'X'], 'P is on the line above the plane; only Y on that line touches g.', PLANE],
['naming', 'Which is the correct way to name the ray that starts at Y and passes through Z?', ['Ray YZ', 'Ray ZY', 'Segment YZ', 'Line ZY'], 'A ray is named with its endpoint first.'],
['naming', 'How many lines can be drawn through two different points?', ['Exactly one', 'Exactly two', 'Infinitely many', 'None'], 'Through any two points there is exactly one line.'],
['naming', 'Rays YX and YZ point in opposite directions along one line. What are they called?', ['Opposite rays', 'Collinear segments', 'Vertical rays', 'Congruent rays'], 'Opposite rays share an endpoint and together form a line.'],
['naming', '∠ABC has its vertex at', ['B', 'A', 'C', 'the midpoint of AC'], 'The middle letter of an angle name is the vertex.'],
['logic', 'In "If a figure is a square, then it has four right angles," what is the hypothesis?', ['A figure is a square', 'It has four right angles', 'If a figure is a square', 'Four right angles make a square'], 'The hypothesis is the part after "if" (without the word "if").'],
['logic', 'What is the inverse of "If an angle is acute, then it measures less than 90°"?', ['If an angle is not acute, then it does not measure less than 90°', 'If an angle measures less than 90°, then it is acute', 'If an angle does not measure less than 90°, then it is not acute', 'An angle is acute if and only if it measures less than 90°'], 'Inverse = negate both parts, keep the order.'],
['logic', '"If two angles are a linear pair, then they are supplementary." What is the converse, and is it true?', ['If two angles are supplementary, then they are a linear pair; false', 'If two angles are supplementary, then they are a linear pair; true', 'If two angles are not a linear pair, then they are not supplementary; false', 'If two angles are not supplementary, then they are not a linear pair; true'], 'Supplementary angles do not have to be next to each other (e.g., 100° and 80° in different places), so the converse is false.'],
['logic', 'Which is a counterexample to "If a number is divisible by 2, then it is divisible by 4"?', ['6', '8', '7', '12'], '6 is divisible by 2 (hypothesis true) but not by 4 (conclusion false).'],
['logic', 'Which biconditional is true?', ['An angle is straight if and only if it measures 180°', 'A number is even if and only if it is divisible by 4', 'A shape is a rectangle if and only if it has four sides', 'Two angles are congruent if and only if they are vertical'], 'Straight ↔ 180° works both ways. The others fail one direction.'],
['logic', 'Which statement has the same truth value as "If x = 5, then x² = 25"?', ['If x² ≠ 25, then x ≠ 5', 'If x² = 25, then x = 5', 'If x ≠ 5, then x² ≠ 25', 'x = 5 if and only if x² = 25'], 'That is the contrapositive, which always matches the original. (The converse fails for x = −5.)'],
['logic', 'A student says the counterexample to "If you live in California, then you live in Los Altos" is "someone who lives in Texas." What is wrong?', ['The hypothesis must be true: the counterexample must live in California but not in Los Altos', 'Nothing is wrong', 'A counterexample must make both parts true', 'Counterexamples only work for math statements'], 'A good counterexample: someone who lives in San Jose.'],
['logic', 'The statement "If an animal is a dog, then it has four legs" is false. Why?', ['A dog that lost a leg is a dog without four legs', 'Cats also have four legs', 'Some four-legged animals are not dogs', 'Dogs are mammals'], 'The counterexample keeps the hypothesis true (a dog) and makes the conclusion false. Cats only show the converse is false.'],
['sequences', 'Find the common difference of 14, 8.5, 3, −2.5, …', ['−5.5', '5.5', '−6', '−11'], '8.5 − 14 = −5.5, and it repeats.'],
['sequences', 'An arithmetic sequence has a₁ = 7 and d = 3. What is a₄₀?', ['124', '127', '120', '1,227'], 'a₄₀ = 7 + 3(40 − 1) = 7 + 117 = 124.'],
['sequences', 'An arithmetic sequence has a₄ = 10 and a₁₀ = 46. What is a₁?', ['−8', '4', '−2', '6'], 'd = (46 − 10) ÷ 6 = 6. a₁ = a₄ − 3d = 10 − 18 = −8.'],
['sequences', 'A geometric sequence has a₂ = 12 and a₅ = 324. What is r?', ['3', '−3', '±3', '104'], 'r³ = 324 ÷ 12 = 27, so r = 3. An odd power has only one real root, so no ±.'],
['sequences', 'A geometric sequence has a₃ = 5 and a₇ = 405. What are the possible values of r?', ['r = 3 or r = −3', 'r = 3 only', 'r = 81', 'r = 100'], 'r⁴ = 405 ÷ 5 = 81, so r = ±3. An even power allows both signs.'],
['sequences', 'Which is the explicit formula for 5, 10, 20, 40, …?', ['aₙ = 5 · 2ⁿ⁻¹', 'aₙ = 5 + 5(n − 1)', 'aₙ = 2 · 5ⁿ⁻¹', 'aₙ = 5 · 2ⁿ'], 'Geometric with a₁ = 5 and r = 2. Check n = 1: 5 · 2⁰ = 5.'],
['sequences', 'Which term of the arithmetic sequence 4, 11, 18, … equals 186?', ['27th', '26th', '28th', '25th'], '4 + 7(n − 1) = 186 → 7(n − 1) = 182 → n − 1 = 26 → n = 27.'],
['sequences', 'Two terms are given: a₃ = 20 and a₆ = 160. If the sequence is geometric, what is r?', ['2', '±2', '8', '46⅔'], 'r³ = 160 ÷ 20 = 8, so r = 2.'],
['segments', 'Find the midpoint of the segment from (−3, 8) to (7, −2).', ['(2, 3)', '(5, 5)', '(4, 6)', '(−5, 5)'], '((−3 + 7)/2, (8 − 2)/2) = (2, 3).'],
['segments', 'M is the midpoint of AB, AM = 3x + 4 and MB = 5x − 8. Find AB.', ['44', '22', '6', '11'], '3x + 4 = 5x − 8 → x = 6. AM = 22, so AB = 44.'],
['segments', 'B is between A and C, AB = 2x + 1, BC = 3x − 4 and AC = 27. Find BC.', ['14', '6', '13', '27'], '(2x + 1) + (3x − 4) = 27 → 5x − 3 = 27 → x = 6. BC = 3(6) − 4 = 14.'],
['segments', 'Find the distance between (1, −2) and (7, 6).', ['10', '14', '8', '√28'], '√((7 − 1)² + (6 − (−2))²) = √(36 + 64) = √100 = 10.'],
['segments', 'M is the midpoint of PQ with PM = x² − 4x and MQ = 12. Find all possible values of x.', ['x = 6 or x = −2', 'x = 6 only', 'x = −2 only', 'x = 4 or x = 3'], 'x² − 4x = 12 → x² − 4x − 12 = 0 → (x − 6)(x + 2) = 0. Both give PM = 12, which is positive, so both work.'],
['segments', 'Points A, B, C are collinear and AC = AB + BC. Which point is between the other two?', ['B', 'A', 'C', 'You cannot tell'], 'The Segment Addition Postulate applies when B is between A and C.'],
['segments', 'Q is the midpoint of PR. If PR = 9y − 3 and PQ = 4y + 1, find PR.', ['42', '21', '5', '24'], '2(4y + 1) = 9y − 3 → 8y + 2 = 9y − 3 → y = 5. PR = 9(5) − 3 = 42.'],
['segments', 'A student solves LM = MN and gets x = 3 or x = −4. With MN = 2x + 1, which values are allowed?', ['x = 3 only', 'x = −4 only', 'Both', 'Neither'], 'x = 3 gives MN = 7. x = −4 gives MN = −7, and a length cannot be negative.'],
['angles', 'B is in the interior of ∠ADC, m∠ADB = 37° and m∠ADC = 112°. Find m∠BDC.', ['75°', '149°', '56°', '37°'], 'Angle Addition: 37 + m∠BDC = 112 → 75°.'],
['angles', 'Ray QS bisects ∠PQR and m∠PQR = 2x + 40. If m∠PQS = 3x − 10, find x.', ['15', '30', '10', '50'], 'm∠PQS = ½ m∠PQR: 3x − 10 = x + 20 → 2x = 30 → x = 15. Check: 3(15) − 10 = 35 and (2·15 + 40) ÷ 2 = 35.'],
['angles', 'An angle measures 90°. It is', ['a right angle', 'an acute angle', 'an obtuse angle', 'a straight angle'], 'Exactly 90° is a right angle.'],
['angles', 'Ray DE bisects ∠CDF. If m∠CDE = 47°, what is m∠CDF?', ['94°', '47°', '23.5°', '133°'], 'The bisector makes two 47° halves: 2 · 47 = 94.'],
['angles', 'm∠AOB = 25°, m∠BOC = 40° and m∠COD = 25°, with the rays in order A, B, C, D. Which ray bisects ∠AOD?', ['None of the given rays; the bisector is at 45° from OA', 'OB', 'OC', 'Both OB and OC'], 'm∠AOD = 90°, so its bisector is 45° from OA. OB is at 25° and OC at 65°.'],
['angles', 'Two angles are congruent. What can you say about their measures?', ['They are equal', 'They add to 90°', 'They add to 180°', 'They share a vertex'], 'Congruent angles have equal measures (definition of congruent angles).'],
['proofs', 'From 3x − 7 = 20 to 3x = 27, which property is used?', ['Addition Property of Equality', 'Subtraction Property of Equality', 'Distributive Property', 'Multiplication Property of Equality'], 'Add 7 to both sides.'],
['proofs', 'From 4(x + 2) = 36 to 4x + 8 = 36, which property is used?', ['Distributive Property', 'Substitution Property', 'Addition Property of Equality', 'Division Property of Equality'], 'Multiply 4 through the parentheses.'],
['proofs', 'From AB = CD to CD = AB, which property is used?', ['Symmetric Property', 'Reflexive Property', 'Transitive Property', 'Substitution Property'], 'Symmetric: if a = b, then b = a.'],
['proofs', 'A proof says "∠1 ≅ ∠2, so m∠1 = m∠2." What is the reason?', ['Definition of congruent angles', 'Reflexive Property', 'Angle Addition Postulate', 'Definition of angle bisector'], 'Congruent angles have equal measures by definition.'],
['proofs', 'Given: B is the midpoint of AC. A student writes "AB + BC = AC, Definition of midpoint." What is wrong?', ['That statement comes from the Segment Addition Postulate; the midpoint definition gives AB = BC', 'Nothing is wrong', 'It should be the Reflexive Property', 'It should be the Angle Addition Postulate'], 'Definition of midpoint → equal halves. Segment Addition → part + part = whole.'],
['proofs', 'In the proof of #10, which step must come BEFORE "x = 9"?', ['5x + 3 + 13(⅓x) + x = 32(⅓x)', 'AB = 48 and BC = 48', 'AB = BC', 'B is the midpoint of AC'], 'You substitute y = ⅓x and solve first; the lengths and the conclusion come after.']
];


const PROOFS = [
  { id: 'p9', title: 'Review #9 (GE bisects ∠FGH)', given: 'GE is in the interior of ∠FGH, m∠FGE = 64°, m∠FGH = 128°', prove: 'GE bisects ∠FGH',
    fig: F.rays([[150, 'F'], [95, 'E'], [22, 'H']], { v: 'G', aria: 'Rays GF, GE and GH' }),
    steps: [['GE is in the interior of ∠FGH; m∠FGE = 64°; m∠FGH = 128°', 'Given'], ['m∠FGE + m∠EGH = m∠FGH', 'Angle Addition Postulate'], ['64° + m∠EGH = 128°', 'Substitution Property'], ['m∠EGH = 64°', 'Subtraction Property of Equality'], ['m∠FGE = m∠EGH', 'Substitution Property'], ['∠FGE ≅ ∠EGH', 'Definition of congruent angles'], ['GE bisects ∠FGH', 'Definition of angle bisector']] },
  { id: 'p10', title: 'Review #10 (B is the midpoint of AC)', given: 'B is on AC, AB = 5x + 3, BC = 13y + x, AC = 32y, y = ⅓x', prove: 'B is the midpoint of AC',
    fig: F.seg([[0, 'A', '5x + 3'], [0.5, 'B', '13y + x'], [1, 'C']]),
    steps: [['B is on AC; AB = 5x + 3; BC = 13y + x; AC = 32y; y = ⅓x', 'Given'], ['AB + BC = AC', 'Segment Addition Postulate'], ['5x + 3 + 13y + x = 32y', 'Substitution Property'], ['5x + 3 + 13(⅓x) + x = 32(⅓x)', 'Substitution Property'], ['x = 9', 'Algebra (combine like terms and solve)'], ['AB = 48 and BC = 48', 'Substitution Property'], ['AB = BC', 'Transitive Property'], ['B is the midpoint of AC', 'Definition of midpoint']] },
  { id: 'pmid', title: 'Midpoint algebra proof', given: 'M is the midpoint of LN, LM = 2x + 5, MN = 4x − 7', prove: 'x = 6',
    steps: [['M is the midpoint of LN; LM = 2x + 5; MN = 4x − 7', 'Given'], ['LM = MN', 'Definition of midpoint'], ['2x + 5 = 4x − 7', 'Substitution Property'], ['12 = 2x', 'Subtraction Property of Equality'], ['6 = x', 'Division Property of Equality'], ['x = 6', 'Symmetric Property']] },
  { id: 'pseg', title: 'Segment proof', given: 'A, B, C, D are collinear in that order; AB = CD', prove: 'AC = BD',
    fig: F.seg([[0, 'A'], [0.3, 'B'], [0.7, 'C'], [1, 'D']]),
    steps: [['AB = CD', 'Given'], ['AB + BC = CD + BC', 'Addition Property of Equality'], ['AB + BC = AC and BC + CD = BD', 'Segment Addition Postulate'], ['AC = BD', 'Substitution Property']] }
];

C.flagQ(Q, '"If you are lactose intolerant', 'this is from review #2b. Kenzie marked it false using a lactase-pill counterexample. That reasoning is correct logic, but confirm the answer your teacher expects.');

const GENS = [
['sequences', r => {
  const j = ri(r, 2, 15), k = j + ri(r, 3, 7), d = nz(r, -40, 40) / pk(r, [1, 2, 4, 10]), aj = ri(r, -300, 300), ak = aj + d * (k - j);
  return [`An arithmetic sequence has a${sub(j)} = ${num(aj)} and a${sub(k)} = ${num(+ak.toFixed(4))}. What is the common difference d?`, C.distinct4(num(d), [num(-d), num(+((ak - aj) / (k - j + 1)).toFixed(3)), num(+(ak - aj).toFixed(3)), num(+((aj - ak) / (k - j)).toFixed(3) * 2)], r),
    `d = (a${sub(k)} − a${sub(j)}) ÷ (${k} − ${j}) = ${num(+(ak - aj).toFixed(4))} ÷ ${k - j} = ${num(d)}. So aₙ = ${num(aj)} ${d < 0 ? '−' : '+'} ${num(Math.abs(d))}(n − ${j}).`];
}],
['sequences', r => {
  const j = ri(r, 2, 9), R = ri(r, 2, 12), a = nz(r, -9, 9) * pk(r, [1, 1, 3, 7]), ak = a * R * R;
  return [`A geometric sequence has a${sub(j)} = ${num(a)} and a${sub(j + 2)} = ${num(ak)}. What are the possible common ratios?`, C.distinct4(`r = ${R} or r = −${R}`, [`r = ${R} only`, `r = ${R * R}`, `r = ${num((ak - a) / 2)}`, `r = −${R} only`], r),
    `a${sub(j + 2)} = a${sub(j)} · r², so r² = ${num(ak)} ÷ ${num(a)} = ${R * R} and r = ±${R}. Two steps apart means r is squared, so both signs work.`];
}],
['sequences', r => {
  const a1 = ri(r, -20, 20), d = nz(r, -9, 9), n = ri(r, 20, 80);
  return [`What is the ${ord(n)} term of the arithmetic sequence ${[0, 1, 2, 3].map(i => num(a1 + d * i)).join(', ')}, …?`, C.distinct4(num(a1 + d * (n - 1)), [num(a1 + d * n), num(a1 * d * (n - 1)), num(a1 + d * (n - 2)), num(d * (n - 1))], r),
    `d = ${num(d)}, so a${sub(n)} = ${num(a1)} ${d < 0 ? '−' : '+'} ${Math.abs(d)}(${n} − 1) = ${num(a1 + d * (n - 1))}.`];
}],
['segments', r => {
  const M = [ri(r, -8, 8), ri(r, -8, 8)], P = [ri(r, -10, 10), ri(r, -10, 10)], Q = [2 * M[0] - P[0], 2 * M[1] - P[1]];
  if (P[0] === M[0] || P[1] === M[1]) return GENS[3][1](r);
  const f = p => `(${num(p[0])}, ${num(p[1])})`;
  return [`M${f(M)} is the midpoint of PQ and P = ${f(P)}. What are the coordinates of Q?`, C.distinct4(f(Q), [f([(M[0] + P[0]) / 2, (M[1] + P[1]) / 2]), f([P[0] - 2 * M[0], P[1] - 2 * M[1]]), f([M[0] - P[0], M[1] - P[1]]), f([2 * P[0] - M[0], 2 * P[1] - M[1]]), f([Q[0], -Q[1]]), f([Q[1], Q[0]])], r),
    `Double the midpoint and subtract the known endpoint: Q = (2(${num(M[0])}) − (${num(P[0])}), 2(${num(M[1])}) − (${num(P[1])})) = ${f(Q)}.`];
}],
['segments', r => {
  const x = ri(r, 2, 12), a = ri(r, 2, 7), c = ri(r, 2, 7), b = ri(r, -9, 12), d = ri(r, -9, 12);
  const AB = a * x + b, BC = c * x + d; if (AB <= 0 || BC <= 0) return GENS[4][1](r);
  const e = ri(r, 1, a + c - 1), f = AB + BC - e * x;
  return [`B is between A and C. AB = ${lin(a, b)}, BC = ${lin(c, d)} and AC = ${lin(e, f)}. Find AC.`, C.distinct4(num(AB + BC), [num(x), num(AB), num(AB + BC + a + c), num(BC)], r),
    `AB + BC = AC: ${lin(a + c, b + d)} = ${lin(e, f)} → x = ${x}. AC = ${AB} + ${BC} = ${AB + BC}.`];
}],
['segments', r => {
  const k = pk(r, [-4, -3, -2, 2, 3, 4, 5]), v = (k > 0 ? 1 : -1) * ri(r, 1, 6), w = -(k > 0 ? 1 : -1) * ri(r, 1, 6), a = pk(r, [1, 2, -1, -2]);
  const b = k - a * (v + w), c = a * v * w;
  const poly = `${a === 1 ? '' : a === -1 ? '−' : num(a)}x²${sgn(b)}${c ? (c < 0 ? ' − ' + -c : ' + ' + c) : ''}`;
  return [`M is the midpoint of LN with LM = ${poly} and MN = ${num(k)}x. Find all possible values of x.`, C.distinct4(`x = ${num(v)} only`, [`x = ${num(w)} only`, `x = ${num(v)} or x = ${num(w)}`, `x = ${num(-v)} only`, `x = ${num(-v)} or x = ${num(-w)}`], r),
    `Set LM = MN and solve: ${a === 1 ? '' : a === -1 ? '−' : num(a)}${fac(v)}${fac(w)} = 0 → x = ${num(v)} or ${num(w)}. x = ${num(w)} makes MN = ${num(k * w)}, a negative length, so only x = ${num(v)} (MN = ${num(k * v)}).`];
}],
['angles', r => {
  const x = ri(r, 3, 15), a = ri(r, 2, 6), c = a + ri(r, 1, 4), b = ri(r, 5, 30), d = a * x + b - c * x;
  if (a * x + b >= 89 || c * x + d <= 0) return GENS[6][1](r);
  return [`BD bisects ∠ABC. m∠ABD = (${lin(a, b)})° and m∠DBC = (${lin(c, d)})°. Find m∠ABC.`, C.distinct4(`${2 * (a * x + b)}°`, [`${a * x + b}°`, `${x}°`, `${4 * (a * x + b)}°`, `${2 * (a * x + b) + 10}°`], r),
    `Set the halves equal: ${lin(a, b)} = ${lin(c, d)} → x = ${x}. Each half is ${a * x + b}°, so m∠ABC = ${2 * (a * x + b)}°.`];
}],
['angles', r => {
  const t = ri(r, 8, 40);
  return [`In the figure, DB bisects ∠ADC, DJ bisects ∠BDC and m∠JDB = ${t}°. Find m∠ADC.`, C.distinct4(`${4 * t}°`, [`${2 * t}°`, `${3 * t}°`, `${t}°`], r),
    `m∠BDC = 2 · ${t} = ${2 * t}°, then m∠ADC = 2 · ${2 * t} = ${4 * t}°.`, F.rays([[100, 'A'], [70, 'B'], [45, 'J'], [18, 'C']], { arcs: [[1, 2, t + '°']] })];
}]
];
function ord(n) { const t = n % 100, e = n % 10; return n + (t >= 11 && t <= 13 ? 'th' : e === 1 ? 'st' : e === 2 ? 'nd' : e === 3 ? 'rd' : 'th'); }
function fac(v) { return v < 0 ? `(x + ${-v})` : `(x − ${v})`; }
function sub(n) { return String(n).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join(''); }

const EXPLORE = `<h2>Sequence solver</h2>
<p class="muted">Type any two terms of a sequence. It shows the work for d (arithmetic) and r (geometric), the way your teacher wants it: no guess and check.</p>
<div class="grid2"><div class="panel sliders">
<label for="sJ">First known term: position j and value aⱼ</label><div class="stepper"><input id="sJ" type="number" value="7" style="width:6em" class="ninp"><input id="sAJ" type="number" value="-31" step="any" class="ninp"></div>
<label for="sK">Second known term: position k and value aₖ</label><div class="stepper"><input id="sK" type="number" value="9" style="width:6em" class="ninp"><input id="sAK" type="number" value="-1252431" step="any" class="ninp"></div>
</div><div class="panel soft" id="sOut" aria-live="polite"></div></div>`;

GEOH.units.push({
  icon: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 46L58 18"/><path d="M50 14l8 4-4 8"/></g><g fill="currentColor"><circle cx="18" cy="39.5" r="4.5"/><circle cx="36" cy="30" r="4.5"/></g></svg>',
  id: 'basics', num: '1', group: 'Unit 1', color: '#1d4ed8', title: 'Tools of geometry, logic & sequences', date: '2026-09-04',
  summary: 'Naming points, lines, planes, rays and angles; converses and counterexamples; arithmetic and geometric sequences; midpoints, bisectors and algebraic proofs.',
  goals: ['Name lines, rays, segments and angles correctly, and spot collinear and coplanar points', 'Write a converse, judge true or false, and give a real counterexample', 'Find d or r from any two terms (no guess and check) and write an explicit formula', 'Use segment addition, midpoints and angle bisectors, and check quadratic answers', 'Write two-column proofs with the properties of equality and definitions'],
  topics: { naming: 'Points, lines & planes', logic: 'Conditionals & logic', sequences: 'Sequences', segments: 'Segments & midpoints', angles: 'Angles & bisectors', proofs: 'Algebraic proofs' },
  flags: [
    '<b>Review #2e (which statement is a definition):</b> a definition must be true in both directions. As worded, none of 2a–2d is true both ways (2b depends on the lactase-pill counterexample). Ask which answer the teacher wants.',
    '<b>Review #1 diagram:</b> the app redraws it from the scan, with X, Y, Z on one line in plane g and P above the plane. If your copy looks different, go by your copy.',
    '<b>Reason names in proofs:</b> the app uses common names (Substitution Property, Definition of congruent angles, ...). Use your teacher\'s exact wording on the test; close equivalents are accepted in Fill in the reasons.'],
  lessons: LESSONS, teach: TEACH, cards: CARDS, questions: Q, gens: GENS.concat(C.proofGens(PROOFS, 'proofs')), proofs: PROOFS,
  explore: { label: 'Sequence solver', html: EXPLORE, init() {
    const go = () => {
      const j = +$('#sJ').value, k = +$('#sK').value, aj = +$('#sAJ').value, ak = +$('#sAK').value, n = k - j, f = v => +v.toPrecision(10);
      if (!Number.isInteger(j) || !Number.isInteger(k) || j < 1 || k < 1 || n === 0) { $('#sOut').innerHTML = '<p>Use two different whole-number positions (1 or more).</p>'; return; }
      const d = f((ak - aj) / n);
      let h = `<h3>Arithmetic</h3><p>a${sub(j)} + ${n}d = a${sub(k)} → ${n}d = ${f(ak - aj)} → <b>d = ${d}</b></p><div class="eq">aₙ = ${aj} ${d < 0 ? '−' : '+'} ${Math.abs(d)}(n − ${j})</div>`;
      h += '<h3 style="margin-top:16px">Geometric</h3>';
      if (aj === 0) h += '<p>A geometric sequence cannot have a term of 0.</p>';
      else {
        const q = ak / aj, m = Math.abs(n);
        if (q < 0 && m % 2 === 0) h += `<p>r${sup(m)} = ${f(q)} is negative with an even power, so no real geometric sequence fits.</p>`;
        else {
          const R = f(Math.sign(q) * Math.abs(q) ** (1 / m)), both = m % 2 === 0;
          h += `<p>a${sub(j)} · r${sup(n)} = a${sub(k)} → r${sup(n)} = ${f(ak)} ÷ ${f(aj)} = ${f(q)} → <b>r = ${both ? '±' + Math.abs(R) : R}</b>${both ? ' (even power, so both signs work)' : ''}</p><div class="eq">aₙ = ${aj} · ${both ? '(±' + Math.abs(R) + ')' : R}ⁿ⁻${String(j).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')}</div>`;
        }
      }
      $('#sOut').innerHTML = h;
    };
    ['#sJ', '#sK', '#sAJ', '#sAK'].forEach(s => { $(s).oninput = go; }); go();
  } }
});
function sup(n) { return String(n).replace('-', '⁻').split('').map(d => d === '⁻' ? d : '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''); }
})();
