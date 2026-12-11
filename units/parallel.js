/* GeoH unit 2: Angle relationships & parallel lines (matches the class Unit 2 Review):
   linear pairs, vertical, complementary and supplementary angles; angle pairs formed by a transversal;
   proving lines parallel and angle relationships; slopes of parallel and perpendicular lines. */
(() => {
const $ = s => document.querySelector(s);
const F = window.GEOFIG, C = window.GEOH_CORE;
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pk = (r, a) => a[Math.floor(r() * a.length)];
const lin = (a, b) => `${a === 1 ? '' : a === -1 ? '−' : a}x${b ? (b < 0 ? ' − ' + -b : ' + ' + b) : ''}`;

/* pairs on the standard figure: 1 UL, 2 UR, 3 LL, 4 LR at the top crossing; 5-8 the same at the bottom */
const ACUTE = new Set([2, 3, 6, 7]);
const PAIRS = [
  ['corresponding', [[1, 5], [2, 6], [3, 7], [4, 8]], 'congruent', 'Corresponding Angles Postulate'],
  ['alternate interior', [[3, 6], [4, 5]], 'congruent', 'Alternate Interior Angles Theorem'],
  ['alternate exterior', [[1, 8], [2, 7]], 'congruent', 'Alternate Exterior Angles Theorem'],
  ['same-side interior', [[3, 5], [4, 6]], 'supplementary', 'Same-Side Interior Angles Theorem'],
  ['vertical', [[1, 4], [2, 3], [5, 8], [6, 7]], 'congruent', 'Vertical Angles Theorem'],
  ['a linear pair', [[1, 2], [3, 4], [5, 6], [7, 8], [1, 3], [2, 4], [5, 7], [6, 8]], 'supplementary', 'Linear Pair Postulate']
];

const TWO = `<svg viewBox="0 0 320 130" class="qsvg" role="img" aria-label="Two intersecting lines with angles 1 and 2 forming a linear pair"><g stroke="currentColor" stroke-width="2.2"><path d="M20 110L300 60"/><path d="M190 120L240 10"/></g>${F.txt(198, 70, '1')}${F.txt(236, 66, '2')}</svg>`;
const THREE = `<svg viewBox="0 0 320 130" class="qsvg" role="img" aria-label="Angles 1, 2 and 3 side by side along a straight line"><g stroke="currentColor" stroke-width="2.2"><path d="M20 112H300"/><path d="M170 112L120 14"/><path d="M170 112L215 14"/></g>${F.txt(128, 104, '1')}${F.txt(168, 80, '2')}${F.txt(206, 104, '3')}</svg>`;
const XHK = (n) => `<svg viewBox="0 0 320 140" class="qsvg" role="img" aria-label="Lines JL and MK cross at H${n ? ', ray HN' : ''}"><g stroke="currentColor" stroke-width="2.2"><path d="M20 90H300"/><path d="M110 30L240 125"/>${n ? '<path d="M178 90L222 14"/>' : ''}</g>${F.txt(30, 110, 'J', { it: 1 })}${F.txt(292, 110, 'L', { it: 1 })}${F.txt(108, 22, 'M', { it: 1 })}${F.txt(250, 136, 'K', { it: 1 })}${F.txt(172, 112, 'H', { it: 1 })}${n ? F.txt(228, 14, 'N', { it: 1 }) : ''}</svg>`;
const PERP = F.rays([[170, 'B'], [100, 'A'], [30, 'J'], [10, 'C']], { arcs: [[2, 3, '20°']], aria: 'Rays DB, DA, DJ and DC; DA is perpendicular to DC' });
const TRI = `<svg viewBox="0 0 320 130" class="qsvg" role="img" aria-label="Triangle between parallel lines a and b with angles 1 at the top, 2 and 3 at the bottom"><g stroke="currentColor" stroke-width="2.2"><path d="M20 20H300M20 110H300"/><path d="M90 110L150 20L230 110" fill="none"/></g>${F.txt(150, 40, '1')}${F.txt(108, 102, '2')}${F.txt(210, 102, '3')}${F.txt(310, 24, 'a', { it: 1 })}${F.txt(310, 114, 'b', { it: 1 })}</svg>`;

const LESSONS = [
['pairs', '1. Angle pairs', `<ul><li><b>Complementary</b>: two angles that add to <b>90°</b>. <b>Supplementary</b>: add to <b>180°</b>.</li><li><b>Linear pair</b>: adjacent angles whose outer sides form a straight line. They are <b>supplementary</b> (Linear Pair Postulate). If m∠1 = 120°, its linear-pair partner is 60°.</li><li><b>Vertical angles</b>: the opposite angles where two lines cross. They are <b>congruent</b> (Vertical Angles Theorem). If m∠JHM = 40°, then m∠LHK = 40°.</li><li>Angles along a straight line add to 180°: 40° + 44° + m∠3 = 180° → m∠3 = 96°.</li><li>Chain them: m∠JHM = 42° → vertical ∠LHK = 42° → ∠LHN is its complement, 48°.</li><li>DA ⊥ DC means m∠ADC = 90°. With m∠JDC = 20°, m∠ADJ = 70°; DA bisects ∠BDJ, so m∠JDB = 140°.</li></ul>`, 'Complementary → Corner (90°). Supplementary → Straight (180°).'],
['transversal', '2. Parallel lines cut by a transversal', `${F.transversal()}<ul><li><b>Corresponding</b> (same spot at each crossing): 1 &amp; 5, 2 &amp; 6, 3 &amp; 7, 4 &amp; 8 → <b>congruent</b>.</li><li><b>Alternate interior</b> (between the lines, opposite sides): 3 &amp; 6, 4 &amp; 5 → <b>congruent</b>.</li><li><b>Alternate exterior</b> (outside, opposite sides): 1 &amp; 8, 2 &amp; 7 → <b>congruent</b>.</li><li><b>Same-side interior</b> (between, same side): 3 &amp; 5, 4 &amp; 6 → <b>supplementary</b>.</li><li>Shortcut: with parallel lines every angle is either the "small" one or the "big" one. Small ones are congruent to each other, big ones are congruent to each other, and small + big = 180°.</li></ul>`, 'These rules only work if the lines are PARALLEL. Check for the arrow marks or the word "parallel".'],
['proofs', '3. Proofs with parallel lines', `<ul><li><b>Forward</b> (lines are parallel → angles): Corresponding Angles Postulate, Alternate Interior/Exterior Angles Theorems, Same-Side Interior Angles Theorem.</li><li><b>Converse</b> (angles → lines are parallel): <b>Converse of</b> the Corresponding Angles Postulate, Converse of the Alternate Interior Angles Theorem, Converse of the Same-Side Interior Angles Theorem, etc.</li><li>Rule of thumb: if the Given says the lines are parallel, use the theorem; if you are trying to <b>prove</b> the lines parallel, use a <b>converse</b>.</li><li>#9 idea: start from the Given pair, use vertical angles or a linear pair to reach a pair of alternate interior (or corresponding) angles that are congruent, or same-side interior angles that are supplementary, then cite the <b>converse</b> to conclude m ∥ n.</li><li>Triangle angle sum (#13): draw the triangle between parallel lines a and b. The two angles next to ∠1 on line a equal ∠2 and ∠3 (alternate interior), and the three angles on line a form a straight angle, so m∠1 + m∠2 + m∠3 = 180°.</li><li>Exterior angle (#14): the triangle's third interior angle + ∠1 + ∠2 = 180° (triangle sum), and that same interior angle + ∠3 = 180° (linear pair). Substitute and subtract: <b>m∠1 + m∠2 = m∠3</b>.</li></ul>`, 'Given parallel → use the theorem. Prove parallel → use the CONVERSE.'],
['slopes', '4. Slopes of parallel and perpendicular lines', `<ul><li><b>Slope</b> m = (y₂ − y₁) ÷ (x₂ − x₁).</li><li><b>Parallel</b> lines have the <b>same slope</b>. <b>Perpendicular</b> lines have <b>opposite reciprocal</b> slopes (their product is −1): 2 and −½, −3 and ⅓.</li><li><b>Point-slope form</b>: y − y₁ = m(x − x₁). Slope-intercept: y = mx + b.</li><li>Review #15: line l through (2.315, −4.7) and (1.792, −3.131): m = 1.569 ÷ (−0.523) = <b>−3</b>. Line p ⊥ l through (−2, 4.12): slope <b>⅓</b>, so y − 4.12 = ⅓(x + 2), or y = ⅓x + 4.787 (exactly ⅓x + 359/75).</li><li>A line parallel to p through (0, 1): same slope, y-intercept 1 → <b>y = ⅓x + 1</b>.</li><li>Vertical lines (x = k) and horizontal lines (y = k) are perpendicular to each other.</li></ul>`, 'Perpendicular: flip the fraction AND change the sign.']];

/* Learn tab: a worked example (revealed one step at a time) and two quick checks per lesson topic */
const TEACH = {
  pairs: { ex: ['Linear pair algebra', '∠1 and ∠2 form a linear pair. m∠1 = (3x + 20)° and m∠2 = (2x + 10)°. Find both angles.', ['A linear pair is supplementary: (3x + 20) + (2x + 10) = 180.', '5x + 30 = 180, so x = 30.', 'm∠1 = 3(30) + 20 = 110° and m∠2 = 2(30) + 10 = 70°.', 'Check: 110 + 70 = 180. ✓'], '110° and 70°'],
    check: [['What is the complement of a 38° angle?', ['52°', '142°', '38°', '62°'], '90 − 38 = 52.'], ['Vertical angles measure (5x − 8)° and (3x + 12)°. Find x.', ['10', '2', '42', '20'], 'Vertical angles are congruent: 5x − 8 = 3x + 12 → x = 10.']] },
  transversal: { ex: ['Use the "small and big" idea', 'm ∥ n, m∠3 = (2x + 15)° and m∠6 = (3x − 10)°. Find m∠3 and m∠5.', ['∠3 and ∠6 are alternate interior angles, so they are congruent.', '2x + 15 = 3x − 10, so x = 25 and m∠3 = 65°.', '∠3 and ∠5 are same-side interior angles, so they are supplementary.', 'm∠5 = 180 − 65 = 115°.'], 'm∠3 = 65°, m∠5 = 115°'],
    check: [['m ∥ n and m∠1 = 120°. Find m∠8.', ['120°', '60°', '30°', '240°'], '∠1 and ∠8 are alternate exterior angles, so they are congruent.'], ['m ∥ n. Which pair is supplementary?', ['∠4 and ∠6', '∠4 and ∠5', '∠2 and ∠6', '∠1 and ∠4'], '∠4 and ∠6 are same-side interior angles.']] },
  proofs: { ex: ['Prove the lines are parallel', 'Given ∠1 ≅ ∠8. Prove m ∥ n.', ['1. ∠1 ≅ ∠8 — Given', '2. ∠1 ≅ ∠4 and ∠8 ≅ ∠5 — Vertical Angles Theorem', '3. ∠4 ≅ ∠5 — Transitive Property of Congruence', '4. m ∥ n — Converse of the Alternate Interior Angles Theorem'], 'Proving lines parallel always ends with a converse.'],
    check: [['Given m ∥ n. Which reason proves ∠2 ≅ ∠6?', ['Corresponding Angles Postulate', 'Converse of the Corresponding Angles Postulate', 'Vertical Angles Theorem', 'Linear Pair Postulate'], 'The lines are given parallel, so use the postulate itself.'], ['Given ∠3 and ∠5 are supplementary. What can you conclude?', ['m ∥ n, by the Converse of the Same-Side Interior Angles Theorem', 'm ⊥ n', '∠3 ≅ ∠5', 'Nothing'], 'Supplementary same-side interior angles prove the lines parallel.']] },
  slopes: { ex: ['Perpendicular line through a point', 'Line l passes through (1, 2) and (4, 11). Find the line perpendicular to l through (6, −1).', ['Slope of l: (11 − 2) ÷ (4 − 1) = 9 ÷ 3 = 3.', 'Perpendicular slope: flip and change sign → −⅓.', 'Plug in (6, −1): −1 = −⅓(6) + b → −1 = −2 + b → b = 1.', 'Answer: y = −⅓x + 1.'], 'y = −⅓x + 1'],
    check: [['What is the slope of a line parallel to 2x − y = 5?', ['2', '−2', '½', '5'], 'y = 2x − 5 has slope 2; parallel lines share it.'], ['What slope is perpendicular to −5/2?', ['2/5', '−2/5', '5/2', '−5/2'], 'Flip and change the sign.']] }
};

const CARDS = [
['Complementary angles', 'Two angles whose measures add to 90°.'],
['Supplementary angles', 'Two angles whose measures add to 180°.'],
['Linear pair', 'Adjacent angles forming a straight line; they are supplementary.'],
['Vertical angles', 'Opposite angles formed by two intersecting lines; they are congruent.'],
['Perpendicular', 'Lines that meet at a right angle (90°).'],
['Transversal', 'A line that crosses two or more other lines.'],
['Corresponding angles', 'Same position at each intersection; congruent if the lines are parallel.'],
['Alternate interior angles', 'Between the lines on opposite sides of the transversal; congruent if parallel.'],
['Alternate exterior angles', 'Outside the lines on opposite sides of the transversal; congruent if parallel.'],
['Same-side interior angles', 'Between the lines on the same side of the transversal; supplementary if parallel.'],
['Converse of Corresponding Angles', 'If corresponding angles are congruent, then the lines are parallel.'],
['Slope', 'Rise over run: (y₂ − y₁)/(x₂ − x₁).'],
['Parallel slopes', 'Equal slopes.'],
['Perpendicular slopes', 'Opposite reciprocals; their product is −1.'],
['Point-slope form', 'y − y₁ = m(x − x₁)'],
['Triangle Angle Sum Theorem', 'The three angles of a triangle add to 180°.']
];

const Q = [
/* angle pairs */
['pairs', 'In the figure, m∠1 = 120°. Find m∠2.', ['60°', '120°', '30°', '240°'], '∠1 and ∠2 form a linear pair, so they are supplementary: 180 − 120 = 60°.', TWO],
['pairs', 'In the figure, m∠1 = 40° and m∠2 = 44°. Find m∠3.', ['96°', '84°', '136°', '6°'], 'The three angles make a straight angle: 40 + 44 + m∠3 = 180.', THREE],
['pairs', '∠1 and ∠2 are complementary and m∠1 = 40°. Find m∠2.', ['50°', '140°', '40°', '320°'], 'Complementary angles add to 90°.'],
['pairs', '∠1 and ∠2 are supplementary and m∠1 = 67°. Find m∠2.', ['113°', '23°', '67°', '293°'], 'Supplementary angles add to 180°.'],
['pairs', 'Lines JL and MK cross at H, and m∠JHM = 40°. Find m∠LHK.', ['40°', '140°', '50°', '20°'], '∠JHM and ∠LHK are vertical angles, so they are congruent.', XHK(false)],
['pairs', 'm∠JHM = 42°, and ∠LHN and ∠LHK are complementary. Find m∠LHN.', ['48°', '42°', '138°', '58°'], '∠LHK is vertical to ∠JHM, so it is 42°. Its complement is 90 − 42 = 48°.', XHK(true)],
['pairs', 'DA ⊥ DC, DA bisects ∠BDJ and m∠JDC = 20°. Find m∠JDB.', ['140°', '70°', '110°', '160°'], 'm∠ADC = 90°, so m∠ADJ = 90 − 20 = 70°. DA bisects ∠BDJ, so m∠JDB = 2 · 70 = 140°.', PERP],
['pairs', 'An angle is 4 times its complement. What is the angle?', ['72°', '18°', '144°', '36°'], 'x + 4x = 90 → x = 18, so the angle is 4 · 18 = 72°.'],
['pairs', 'Which pair of angles is ALWAYS congruent?', ['Vertical angles', 'A linear pair', 'Complementary angles', 'Adjacent angles'], 'Vertical angles are congruent by the Vertical Angles Theorem.'],
/* transversal */
['transversal', 'Lines m ∥ n. Which pair are alternate interior angles?', ['∠3 and ∠6', '∠1 and ∠5', '∠3 and ∠5', '∠1 and ∠8'], 'Alternate interior: between the parallel lines, on opposite sides of the transversal.', F.transversal()],
['transversal', 'Lines m ∥ n. What is the relationship between ∠2 and ∠6?', ['Corresponding, so congruent', 'Alternate interior, so congruent', 'Same-side interior, so supplementary', 'Vertical, so congruent'], 'They sit in the same position (upper right) at each crossing.', F.transversal()],
['transversal', 'Lines m ∥ n. ∠4 and ∠6 are', ['same-side interior angles, so supplementary', 'alternate interior angles, so congruent', 'corresponding angles, so congruent', 'vertical angles, so congruent'], 'Both are between the lines on the same (right) side of the transversal.', F.transversal()],
['transversal', 'Lines m ∥ n and m∠2 = 58°. Find m∠5.', ['122°', '58°', '32°', '148°'], '∠5 is one of the "big" angles: 180 − 58 = 122°. (∠2 ≅ ∠3 and ∠3 + ∠5 = 180°.)', F.transversal({ labels: { 2: '58°' } })],
['transversal', 'Lines m ∥ n. Which angle is NOT congruent to ∠1?', ['∠7', '∠4', '∠5', '∠8'], '∠1 is a "big" angle, like ∠4, ∠5 and ∠8. ∠7 is a "small" angle (it is supplementary to ∠1).', F.transversal()],
['transversal', 'Lines m ∥ n, m∠3 = (3x + 10)° and m∠6 = (5x − 30)°. Find x.', ['20', '5', '25', '10'], '∠3 and ∠6 are alternate interior, so they are congruent: 3x + 10 = 5x − 30 → x = 20.', F.transversal({ labels: { 3: '3x+10', 6: '5x−30' } })],
['transversal', 'Lines m ∥ n, m∠4 = (2x + 20)° and m∠6 = (x + 10)°. Find m∠4.', ['120°', '60°', '50°', '130°'], 'Same-side interior angles are supplementary: 3x + 30 = 180 → x = 50, so m∠4 = 120°.', F.transversal({ labels: { 4: '2x+20', 6: 'x+10' } })],
['transversal', 'If two parallel lines are cut by a transversal that is perpendicular to one of them, the transversal is', ['perpendicular to the other line too', 'parallel to the other line', 'at a 45° angle to the other line', 'not related to the other line'], 'Corresponding angles are congruent, so the other angle is 90° too.'],
/* proofs */
['proofs', 'Given m ∥ n. Which reason justifies ∠1 ≅ ∠5?', ['Corresponding Angles Postulate', 'Converse of the Corresponding Angles Postulate', 'Vertical Angles Theorem', 'Linear Pair Postulate'], 'The lines are given parallel, so use the theorem itself (not the converse).', F.transversal()],
['proofs', 'Given ∠4 and ∠6 are supplementary. Which reason proves m ∥ n?', ['Converse of the Same-Side Interior Angles Theorem', 'Same-Side Interior Angles Theorem', 'Alternate Interior Angles Theorem', 'Definition of supplementary angles'], 'You are proving the lines are parallel, so you need a converse.', F.transversal()],
['proofs', 'Given m ∥ n, prove ∠1 and ∠7 are supplementary. Which chain of reasons works?', ['∠1 ≅ ∠5 (corresponding); ∠5 and ∠7 are a linear pair; substitute', '∠1 ≅ ∠7 (corresponding), so they are supplementary', '∠1 and ∠7 are a linear pair, so they are supplementary', '∠1 ≅ ∠4 (corresponding); ∠4 and ∠7 are a linear pair'], '∠1 and ∠5 are corresponding (congruent), and ∠5 + ∠7 = 180° as a linear pair, so m∠1 + m∠7 = 180°. ∠1 and ∠4 are vertical, not corresponding.', F.transversal()],
['proofs', 'In the triangle-sum proof between parallel lines a and b, why do the two angles beside ∠1 on line a equal ∠2 and ∠3?', ['Alternate Interior Angles Theorem', 'Vertical Angles Theorem', 'Corresponding Angles Postulate', 'Angle Addition Postulate'], 'Each side of the triangle is a transversal of a and b, and those angles are alternate interior.', TRI],
['proofs', 'In that proof, why do the three angles along line a add to 180°?', ['They form a straight angle (Angle Addition / Linear Pair)', 'They are vertical angles', 'They are corresponding angles', 'The Reflexive Property'], 'Angles that together make a straight line add to 180°.', TRI],
['proofs', 'To prove two lines parallel using ∠2 ≅ ∠7, you would cite', ['Converse of the Alternate Exterior Angles Theorem', 'Alternate Exterior Angles Theorem', 'Converse of the Corresponding Angles Postulate', 'Vertical Angles Theorem'], '∠2 and ∠7 are outside the lines on opposite sides: alternate exterior. Proving parallel needs the converse.', F.transversal({ par: false })],
['proofs', 'Before you can use the Alternate Interior Angles Theorem in a proof, what must you already know?', ['The two lines cut by the transversal are parallel', 'The two angles are congruent', 'The transversal is perpendicular to both lines', 'The two angles form a linear pair'], 'The theorem says: IF the lines are parallel, THEN alternate interior angles are congruent. Its converse goes the other way.'],
/* slopes */
['slopes', 'Line l passes through (2.315, −4.7) and (1.792, −3.131). What is its slope?', ['−3', '3', '−⅓', '⅓'], '(−3.131 − (−4.7)) ÷ (1.792 − 2.315) = 1.569 ÷ (−0.523) = −3.'],
['slopes', 'Line p passes through (−2, 4.12) and is perpendicular to a line with slope −3. Which is line p?', ['y − 4.12 = ⅓(x + 2)', 'y − 4.12 = −3(x + 2)', 'y + 4.12 = ⅓(x − 2)', 'y − 4.12 = −⅓(x + 2)'], 'Perpendicular slope = opposite reciprocal of −3, which is ⅓. Use point-slope with (−2, 4.12).'],
['slopes', 'Which line is parallel to y = ⅓x + 4.787 and passes through (0, 1)?', ['y = ⅓x + 1', 'y = −3x + 1', 'y = x + ⅓', 'y = ⅓x − 1'], 'Parallel → same slope ⅓. Through (0, 1) → y-intercept 1.'],
['slopes', 'A line has slope 2/5. What is the slope of a line perpendicular to it?', ['−5/2', '5/2', '−2/5', '2/5'], 'Flip and change sign: −5/2. Check: (2/5)(−5/2) = −1.'],
['slopes', 'Are the lines y = 4x − 1 and 8x − 2y = 6 parallel, perpendicular, or neither?', ['Parallel', 'Perpendicular', 'Neither', 'The same line'], '8x − 2y = 6 → y = 4x − 3. Same slope (4), different intercepts: parallel.'],
['slopes', 'Which pair of lines is perpendicular?', ['x = 3 and y = −2', 'y = 2x and y = −2x', 'y = ½x and y = 2x', 'x = 3 and x = −2'], 'A vertical line and a horizontal line always meet at 90°.'],
['slopes', 'What is the slope of the line through (−1, 4) and (3, −4)?', ['−2', '2', '−½', '0'], '(−4 − 4) ÷ (3 − (−1)) = −8 ÷ 4 = −2.'],
['slopes', 'Line k has the equation 3x + 4y = 12. What is the slope of a line perpendicular to k?', ['4/3', '−3/4', '3/4', '−4/3'], '4y = −3x + 12 → slope −3/4. Opposite reciprocal: 4/3.'],
['pairs', 'Two angles form a linear pair. One is (5x + 8)° and the other is (3x + 12)°. Find the larger angle.', ['108°', '72°', '20°', '90°'], '8x + 20 = 180 → x = 20. The angles are 5(20) + 8 = 108° and 3(20) + 12 = 72°.'],
['pairs', 'Vertical angles measure (7x − 4)° and (4x + 23)°. Find x.', ['9', '3', '19', '27'], 'Vertical angles are congruent: 7x − 4 = 4x + 23 → 3x = 27 → x = 9.'],
['transversal', 'Lines m ∥ n. Which angle is an alternate exterior angle to ∠2?', ['∠7', '∠6', '∠3', '∠8'], 'Alternate exterior: outside the parallel lines, opposite sides of the transversal.', F.transversal()],
['transversal', 'Lines m and n are NOT parallel. Which pair of angles must still be congruent?', ['∠1 and ∠4 (vertical angles)', '∠1 and ∠5 (corresponding)', '∠3 and ∠6 (alternate interior)', '∠2 and ∠7 (alternate exterior)'], 'Vertical angles are congruent whenever two lines cross. The others need parallel lines.', F.transversal({ par: false })],
['proofs', 'Given ∠3 ≅ ∠6. Which conclusion and reason are correct?', ['m ∥ n by the Converse of the Alternate Interior Angles Theorem', 'm ∥ n by the Alternate Interior Angles Theorem', '∠3 and ∠6 are supplementary by the Linear Pair Postulate', 'm ⊥ n by the definition of perpendicular'], 'Congruent alternate interior angles prove the lines parallel (converse).', F.transversal({ par: false })],
['proofs', 'Given m ∥ n and m∠1 = 112°. A student writes "m∠5 = 112° by the Alternate Interior Angles Theorem." What is wrong?', ['∠1 and ∠5 are corresponding angles, so the reason should be the Corresponding Angles Postulate', 'm∠5 should be 68°', 'The lines must be proved parallel first', 'Nothing is wrong'], 'The measure is right, but ∠1 and ∠5 are in the same position at each crossing: corresponding.', F.transversal()],
/* ---- added set ---- */
['pairs', 'The supplement of an angle is 3 times its complement. Find the angle.', ['45°', '30°', '60°', '135°'], '180 − x = 3(90 − x) → 180 − x = 270 − 3x → 2x = 90 → x = 45°.'],
['pairs', 'An angle measures 28°. What is its supplement?', ['152°', '62°', '28°', '332°'], '180 − 28 = 152.'],
['pairs', 'An angle measures 71°. What is its complement?', ['19°', '109°', '29°', '71°'], '90 − 71 = 19.'],
['pairs', 'Two lines intersect and one angle is 35°. What are the other three angles?', ['145°, 35°, 145°', '35°, 35°, 35°', '55°, 35°, 55°', '145°, 145°, 145°'], 'Its vertical angle is 35°, and both linear-pair neighbors are 180 − 35 = 145°.'],
['pairs', 'Two angles are complementary and congruent. What is each angle?', ['45°', '90°', '30°', '60°'], 'x + x = 90 → x = 45.'],
['pairs', 'If two angles form a linear pair and are congruent, each angle is', ['90°', '45°', '180°', '60°'], 'x + x = 180 → x = 90. That is why perpendicular lines make four right angles.'],
['pairs', '∠A and ∠B are vertical angles, m∠A = (x² − 10)° and m∠B = (3x)°. Find all possible values of x.', ['x = 5 only', 'x = −2 only', 'x = 5 or x = −2', 'x = 10 or x = 3'], 'x² − 10 = 3x → (x − 5)(x + 2) = 0. x = −2 gives m∠B = −6°, which is impossible, so only x = 5 (both 15°).'],
['pairs', 'Which pair of angles must be adjacent?', ['A linear pair', 'Complementary angles', 'Supplementary angles', 'Congruent angles'], 'A linear pair shares a side by definition. The others can be anywhere.'],
['transversal', 'Lines m ∥ n and m∠7 = 64°. Find m∠1.', ['116°', '64°', '26°', '296°'], '∠7 is a "small" angle and ∠1 is a "big" one, so they are supplementary: 180 − 64 = 116°.', F.transversal({ labels: { 7: '64°' } })],
['transversal', 'Lines m ∥ n and m∠4 = 121°. Find m∠5.', ['121°', '59°', '31°', '239°'], '∠4 and ∠5 are alternate interior angles, so they are congruent.', F.transversal({ labels: { 4: '121°' } })],
['transversal', 'Lines m ∥ n. Which angles are corresponding to each other?', ['∠4 and ∠8', '∠4 and ∠5', '∠4 and ∠6', '∠4 and ∠1'], 'Both are in the lower-right position at their crossing.', F.transversal()],
['transversal', 'Lines m ∥ n, m∠1 = (4x + 12)° and m∠8 = (6x − 28)°. Find m∠1.', ['92°', '20°', '88°', '112°'], '∠1 and ∠8 are alternate exterior angles, so they are congruent: 4x + 12 = 6x − 28 → x = 20. m∠1 = 92°.', F.transversal({ labels: { 1: '4x+12', 8: '6x−28' } })],
['transversal', 'Lines m ∥ n, m∠3 = (5x)° and m∠5 = (3x + 4)°. Find m∠3.', ['110°', '22°', '70°', '90°'], 'Same-side interior angles are supplementary: 8x + 4 = 180 → x = 22. m∠3 = 110°.', F.transversal({ labels: { 3: '5x', 5: '3x+4' } })],
['transversal', 'Lines m ∥ n. How many of the 8 angles are congruent to ∠2?', ['3 others (∠3, ∠6, ∠7)', '1 other (∠6)', '7 others', 'None'], 'With parallel lines the four "small" angles match: ∠2, ∠3, ∠6, ∠7.', F.transversal()],
['transversal', 'Lines m ∥ n and the transversal is perpendicular to m. What is m∠6?', ['90°', '45°', '180°', 'It cannot be found'], 'Every angle at both crossings is 90°.'],
['transversal', 'Which pair of angles is supplementary when m ∥ n, but NOT congruent?', ['∠3 and ∠5', '∠3 and ∠6', '∠2 and ∠7', '∠1 and ∠5'], 'Same-side interior angles add to 180°. The other pairs are congruent.', F.transversal()],
['proofs', 'Which theorem is used to prove that two lines are parallel?', ['Converse of the Alternate Interior Angles Theorem', 'Alternate Interior Angles Theorem', 'Vertical Angles Theorem', 'Linear Pair Postulate'], 'Converses go from angles to parallel lines.'],
['proofs', 'Given ∠1 ≅ ∠5. What can you conclude, and why?', ['m ∥ n by the Converse of the Corresponding Angles Postulate', 'm ∥ n by the Corresponding Angles Postulate', '∠1 and ∠5 are vertical angles', 'm ⊥ n by the Linear Pair Postulate'], 'Congruent corresponding angles prove the lines parallel.', F.transversal({ par: false })],
['proofs', 'In the proof "Given ∠2 ≅ ∠7, prove m ∥ n," which step connects ∠2 to an angle at the bottom crossing?', ['∠2 ≅ ∠3 (Vertical Angles Theorem), then ∠3 ≅ ∠7 (Transitive)', '∠2 ≅ ∠6 (Corresponding Angles Postulate)', '∠2 ≅ ∠7 (Alternate Exterior Angles Theorem)', '∠2 and ∠4 are a linear pair'], 'You cannot use the Corresponding Angles Postulate yet: it needs the lines to be parallel, which is what you are proving.', F.transversal({ par: false })],
['proofs', 'A student writes "∠3 ≅ ∠6, Given; m ∥ n, Alternate Interior Angles Theorem." What is wrong?', ['It needs the Converse of the Alternate Interior Angles Theorem', 'It needs the Vertical Angles Theorem', '∠3 and ∠6 are corresponding, not alternate interior', 'Nothing is wrong'], 'Going from angles to parallel lines uses the converse.', F.transversal({ par: false })],
['proofs', 'Which reason justifies "m∠5 + m∠7 = 180°" when ∠5 and ∠7 form a linear pair?', ['Linear Pair Postulate', 'Vertical Angles Theorem', 'Corresponding Angles Postulate', 'Angle Bisector Theorem'], 'Angles in a linear pair are supplementary.'],
['proofs', 'In the exterior-angle proof (#14), why is m∠6 + m∠3 = 180° when ∠3 is outside the triangle next to interior ∠6?', ['∠6 and ∠3 form a linear pair', '∠6 and ∠3 are vertical angles', '∠6 and ∠3 are alternate interior angles', 'The Triangle Angle Sum Theorem'], 'They share a side and their outer sides form line b.'],
['proofs', 'What is the reason for the last step of the triangle sum proof, going from m∠2 + m∠1 + m∠3 = 180° to m∠1 + m∠2 + m∠3 = 180°?', ['Commutative Property of Addition', 'Substitution Property', 'Reflexive Property', 'Triangle Angle Sum Theorem'], 'Only the order of the terms changed. (Using the Triangle Angle Sum Theorem would be circular: that is what you are proving.)'],
['proofs', 'Which reason justifies "∠2 ≅ ∠3" when ∠2 and ∠3 are across from each other where two lines cross?', ['Vertical Angles Theorem', 'Linear Pair Postulate', 'Alternate Interior Angles Theorem', 'Definition of angle bisector'], 'Opposite angles at a crossing are vertical angles.'],
['slopes', 'What is the slope of a line perpendicular to y = −4x + 7?', ['1/4', '−1/4', '4', '−4'], 'Opposite reciprocal of −4 is 1/4.'],
['slopes', 'Which line is parallel to y = −2x + 5?', ['4x + 2y = 9', 'y = 2x + 5', 'y = ½x − 2', 'x − 2y = 4'], '4x + 2y = 9 → y = −2x + 4.5: slope −2.'],
['slopes', 'Write the line through (3, −1) parallel to y = 2x − 6.', ['y = 2x − 7', 'y = 2x − 1', 'y = −½x + ½', 'y = 2x + 5'], 'Slope 2: −1 = 2(3) + b → b = −7.'],
['slopes', 'Write the line through (4, 2) perpendicular to y = 2x + 1.', ['y = −½x + 4', 'y = 2x − 6', 'y = −½x + 2', 'y = ½x'], 'Slope −½: 2 = −½(4) + b → b = 4.'],
['slopes', 'What is the slope of a horizontal line?', ['0', 'Undefined', '1', '−1'], 'Horizontal lines have no rise.'],
['slopes', 'What is the slope of a line perpendicular to the line x = 4?', ['0', 'Undefined', '4', '−¼'], 'x = 4 is vertical, so a perpendicular line is horizontal with slope 0.'],
['slopes', 'Lines with slopes 3/4 and −4/3 are', ['perpendicular', 'parallel', 'the same line', 'neither'], '(3/4)(−4/3) = −1.'],
['slopes', 'Line l goes through (0, 2) and (3, 8). Line k goes through (1, 1) and (5, 9). How are they related?', ['Parallel', 'Perpendicular', 'Neither', 'The same line'], 'Both have slope 2 (6/3 and 8/4), and (1, 1) is not on l (l at x = 1 is 4), so they are parallel, not the same line.'],
];


const TRI45 = `<svg viewBox="0 0 320 130" class="qsvg" role="img" aria-label="Triangle between parallel lines a and b; angles 4, 1, 5 along line a and 2, 3 at the bottom"><g stroke="currentColor" stroke-width="2.2" fill="none"><path d="M20 20H300M20 110H300"/><path d="M90 110L150 20L230 110"/></g>${F.txt(150, 40, '1')}${F.txt(108, 102, '2')}${F.txt(210, 102, '3')}${F.txt(122, 34, '4')}${F.txt(180, 34, '5')}${F.txt(310, 24, 'a', { it: 1 })}${F.txt(310, 114, 'b', { it: 1 })}</svg>`;
const PROOFS = [
  { id: 'p8', title: 'Parallel lines → supplementary angles', given: 'm ∥ n', prove: '∠1 and ∠7 are supplementary', fig: F.transversal(),
    steps: [['m ∥ n', 'Given'], ['∠1 ≅ ∠5', 'Corresponding Angles Postulate'], ['m∠1 = m∠5', 'Definition of congruent angles'], ['∠5 and ∠7 form a linear pair', 'Definition of a linear pair'], ['m∠5 + m∠7 = 180°', 'Linear Pair Postulate'], ['m∠1 + m∠7 = 180°', 'Substitution Property'], ['∠1 and ∠7 are supplementary', 'Definition of supplementary angles']] },
  { id: 'p9', title: 'Congruent angles → parallel lines', given: '∠2 ≅ ∠7', prove: 'm ∥ n', fig: F.transversal({ par: false }),
    steps: [['∠2 ≅ ∠7', 'Given'], ['∠2 ≅ ∠3', 'Vertical Angles Theorem'], ['∠3 ≅ ∠7', 'Transitive Property of Congruence'], ['m ∥ n', 'Converse of the Corresponding Angles Postulate']] },
  { id: 'p9b', title: 'Supplementary angles → parallel lines', given: '∠4 and ∠6 are supplementary', prove: 'm ∥ n', fig: F.transversal({ par: false }),
    steps: [['∠4 and ∠6 are supplementary', 'Given'], ['∠4 and ∠3 form a linear pair', 'Definition of a linear pair'], ['∠4 and ∠3 are supplementary', 'Linear Pair Postulate'], ['∠3 ≅ ∠6', 'Congruent Supplements Theorem'], ['m ∥ n', 'Converse of the Alternate Interior Angles Theorem']] },
  { id: 'p13', title: 'Review #13 (triangle angle sum)', given: 'a ∥ b', prove: 'm∠1 + m∠2 + m∠3 = 180°', fig: TRI45,
    steps: [['a ∥ b', 'Given'], ['∠4 ≅ ∠2 and ∠5 ≅ ∠3', 'Alternate Interior Angles Theorem'], ['m∠4 = m∠2 and m∠5 = m∠3', 'Definition of congruent angles'], ['m∠4 + m∠1 + m∠5 = 180°', 'Definition of a straight angle'], ['m∠2 + m∠1 + m∠3 = 180°', 'Substitution Property'], ['m∠1 + m∠2 + m∠3 = 180°', 'Commutative Property of Addition']] },
  { id: 'p14', title: 'Review #14 (exterior angle)', given: 'a ∥ b, with ∠3 the exterior angle at the bottom right and ∠6 the interior angle beside it', prove: 'm∠1 + m∠2 = m∠3',
    steps: [['a ∥ b', 'Given'], ['m∠1 + m∠2 + m∠6 = 180°', 'Triangle Angle Sum Theorem'], ['∠6 and ∠3 form a linear pair', 'Definition of a linear pair'], ['m∠6 + m∠3 = 180°', 'Linear Pair Postulate'], ['m∠1 + m∠2 + m∠6 = m∠6 + m∠3', 'Substitution Property'], ['m∠1 + m∠2 = m∠3', 'Subtraction Property of Equality']] }
];

const GENS = [
['transversal', r => {
  const [name, list, rel] = pk(r, PAIRS.slice(0, 5)), [a, b] = pk(r, list), sw = r() < .5, A = sw ? b : a, B = sw ? a : b;
  const v = ACUTE.has(A) ? ri(r, 35, 80) : 180 - ri(r, 35, 80), ans = ACUTE.has(A) === ACUTE.has(B) ? v : 180 - v;
  return [`Lines m ∥ n and m∠${A} = ${v}°. Find m∠${B}.`, C.distinct4(`${ans}°`, [`${180 - ans}°`, `${Math.abs(90 - ans)}°`, `${ans + 10}°`, `${360 - v}°`], r),
    `∠${A} and ∠${B} are ${name} angles, so they are ${rel}: m∠${B} = ${ans}°.`, F.transversal({ labels: { [A]: v + '°' } })];
}],
['transversal', r => {
  const [name, list, rel] = pk(r, PAIRS.slice(0, 4)), [A, B] = pk(r, list), all = PAIRS.slice(0, 5).map(p => p[0] + ' angles');
  return [`Lines m ∥ n are cut by transversal t. What kind of angle pair are ∠${A} and ∠${B}?`, C.distinct4(`${name} angles`, all.concat(['a linear pair']), r), `∠${A} and ∠${B} are ${name} angles, so with parallel lines they are ${rel}.`, F.transversal()];
}],
['transversal', r => {
  const [name, list, rel, why] = pk(r, PAIRS.slice(0, 4)), [A, B] = pk(r, list), x = ri(r, 8, 30), p = ri(r, 2, 5), q = p + ri(r, 1, 3);
  const vA = ACUTE.has(A) ? ri(r, 40, 75) : 180 - ri(r, 40, 75), vB = rel === 'congruent' ? vA : 180 - vA;
  const bA = vA - p * x, bB = vB - q * x;
  return [`Lines m ∥ n, m∠${A} = (${lin(p, bA)})° and m∠${B} = (${lin(q, bB)})°. Find x.`, C.distinct4(String(x), [String(x + 5), String(x - 3), String(2 * x), String(x + 12)], r),
    `∠${A} and ∠${B} are ${name} angles, so they are ${rel} (${why}). ${rel === 'congruent' ? `${lin(p, bA)} = ${lin(q, bB)}` : `(${lin(p, bA)}) + (${lin(q, bB)}) = 180`} → x = ${x}. (m∠${A} = ${vA}°, m∠${B} = ${vB}°.)`, F.transversal({ labels: { [A]: lin(p, bA).replace(/ /g, ''), [B]: lin(q, bB).replace(/ /g, '') } })];
}],
['pairs', r => {
  const k = ri(r, 2, 5), sup = r() < .5, T = sup ? 180 : 90, extra = ri(r, 0, 3) * 2 * (r() < .5 ? -1 : 1);
  const x = (T - extra) / (k + 1); if (!Number.isInteger(x) || x <= 0) return GENS[3][1](r);
  const big = k * x + extra;
  return [`An angle measures ${extra ? `${extra > 0 ? extra + '° more' : -extra + '° less'} than ${k} times` : `${k} times`} its ${sup ? 'supplement' : 'complement'}. Find the angle.`, C.distinct4(`${big}°`, [`${x}°`, `${T - x * k}°`, `${big + (sup ? 90 : 45)}°`, `${T - big + 10}°`], r),
    `Let the ${sup ? 'supplement' : 'complement'} be x: x + (${k}x${extra ? (extra > 0 ? ' + ' + extra : ' − ' + -extra) : ''}) = ${T} → x = ${x}. The angle is ${big}°.`];
}],
['slopes', r => {
  const n = pk(r, [1, 2, 3, 4, 5]), d = pk(r, [1, 2, 3, 4]), s = r() < .5 ? 1 : -1, perp = r() < .6;
  const fr = (a, b) => { const g = gcd(a, b), A = a / g, B = b / g; return B === 1 ? String(A) : `${A}/${B}`; };
  const m = (s < 0 ? '−' : '') + fr(n, d), ans = perp ? (s > 0 ? '−' : '') + fr(d, n) : m;
  return [`A line has slope ${m}. What is the slope of a line ${perp ? 'perpendicular' : 'parallel'} to it?`, C.distinct4(ans, [m, (s < 0 ? '−' : '') + fr(d, n), (s > 0 ? '−' : '') + fr(d, n), (s > 0 ? '−' : '') + fr(n, d), '0', (s < 0 ? '−' : '') + fr(2 * n, d), (s > 0 ? '−' : '') + fr(d, 2 * n)], r),
    perp ? `Perpendicular slopes are opposite reciprocals: flip ${m} and change its sign → ${ans}.` : 'Parallel lines have equal slopes.'];
}],
['slopes', r => {
  const m = pk(r, [-4, -3, -2, 2, 3, 4]), x0 = ri(r, -6, 6), y0 = ri(r, -6, 6), b = y0 + x0 / m;
  const bs = Number.isInteger(b) ? n2s(b) : `${b < 0 ? '−' : ''}${fracStr(Math.abs(b * Math.abs(m)), Math.abs(m))}`;
  const sl = `${-1 / m > 0 ? '' : '−'}1/${Math.abs(m)}`;
  const yb = v => v === '0' ? '' : v.startsWith('−') ? ` − ${v.slice(1)}` : ` + ${v}`;
  return [`Which line passes through (${n2s(x0)}, ${n2s(y0)}) and is perpendicular to y = ${n2s(m)}x + 5?`, C.distinct4(`y = ${sl}x${yb(bs)}`, [`y = ${n2s(m)}x${yb(n2s(y0 - m * x0))}`, `y = ${n2s(m)}x${yb(bs)}`, `y = ${sl}x${yb(n2s(-y0))}`, `y = ${sl.startsWith('−') ? sl.slice(1) : '−' + sl}x${yb(bs)}`, `y = ${sl}x${yb(n2s(y0))}`, `y = ${sl}x + 5`], r),
    `Perpendicular slope = ${sl}. Then ${n2s(y0)} = (${sl})(${n2s(x0)}) + b → b = ${bs}.`];
}]
];
function n2s(v) { return String(v).replace('-', '−'); }
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function fracStr(a, b) { a = Math.round(a); const g = gcd(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; }

const EXPLORE = `<h2>Transversal lab</h2>
<p class="muted">Drag the slider to change the angle. Pick an angle pair to see where it is and how the two angles are related.</p>
<div class="grid2"><div class="panel"><div id="tFig"></div><div class="sliders"><label for="tAng">Size of the acute angles: <span id="tVal"></span></label><input id="tAng" type="range" min="20" max="88" value="56"></div></div>
<div class="panel soft"><label for="tPair" style="font-weight:700">Angle pair</label><select id="tPair"></select><div id="tMsg" aria-live="polite" style="margin-top:12px"></div></div></div>`;

GEOH.units.push({
  icon: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 22H58M6 44H58M22 58L44 6"/><path d="M50 18l4 4-4 4M50 40l4 4-4 4"/></g></svg>',
  id: 'parallel', num: '2', group: 'Unit 2', color: '#b45309', title: 'Angle relationships & parallel lines', date: '2026-10-02',
  summary: 'Linear pairs, vertical, complementary and supplementary angles; transversal angle pairs; parallel-line proofs; slopes of parallel and perpendicular lines.',
  goals: ['Use linear pairs, vertical angles, complements and supplements to find missing angles', 'Name corresponding, alternate interior, alternate exterior and same-side interior angles', 'Solve for x when parallel lines create congruent or supplementary angles', 'Choose the theorem or its converse as the reason in a proof', 'Write equations of parallel and perpendicular lines'],
  topics: { pairs: 'Angle pairs', transversal: 'Transversals', proofs: 'Parallel-line proofs', slopes: 'Parallel & perpendicular slopes' },
  flags: [
    '<b>Angle numbers:</b> the app\'s transversal diagram numbers angles 1–4 at the top crossing and 5–8 at the bottom (upper-left, upper-right, lower-left, lower-right). Worksheet diagrams may number them differently, so always go by the picture, not the number.',
    '<b>Review #10, #11 and #12</b> (proofs with several parallel lines) are not copied into the app because their diagrams were hard to read in the scan. Practice those from the paper. The app\'s parallel-line proofs cover the same theorems.',
    '<b>Review #13 and #14</b> are rebuilt with the app\'s own angle labels (4 and 5 beside ∠1 for #13; ∠6 for the interior angle in #14). The steps match, but the numbers may not match your sheet.',
    '<b>Straight-angle step:</b> some teachers write "Angle Addition Postulate" and others "Definition of a straight angle" or "Linear Pair Postulate" for angles that make a straight line. Use your teacher\'s choice.'],
  lessons: LESSONS, teach: TEACH, cards: CARDS, questions: Q, gens: GENS.concat(C.proofGens(PROOFS, 'proofs')), proofs: PROOFS,
  explore: { label: 'Transversal lab', html: EXPLORE, init() {
    const opts = PAIRS.flatMap(([n, list, rel, why]) => list.map(([a, b]) => ({ n, a, b, rel, why })));
    $('#tPair').innerHTML = opts.map((o, i) => `<option value="${i}">∠${o.a} and ∠${o.b}: ${o.n}</option>`).join('');
    const draw = () => {
      const v = +$('#tAng').value, o = opts[+$('#tPair').value], m = n => ACUTE.has(n) ? v : 180 - v;
      $('#tVal').textContent = v + '°';
      const labels = {}; for (let i = 1; i <= 8; i++) labels[i] = (i === o.a || i === o.b ? '★' : '') + m(i) + '°';
      $('#tFig').innerHTML = F.transversal({ labels });
      $('#tMsg').innerHTML = `<h3>∠${o.a} and ∠${o.b}</h3><p>They are <b>${o.n}</b> angles, so they are <b>${o.rel}</b>: ${o.rel === 'congruent' ? `${m(o.a)}° = ${m(o.b)}°` : `${m(o.a)}° + ${m(o.b)}° = 180°`}.</p><p class="muted">Reason in a proof: ${o.why}.${o.n === 'vertical' || o.n === 'a linear pair' ? ' This one is true even when the lines are not parallel.' : ' Proving the lines are parallel from this pair uses the converse.'}</p>`;
    };
    $('#tAng').oninput = draw; $('#tPair').onchange = draw; draw();
  } }
});
})();
