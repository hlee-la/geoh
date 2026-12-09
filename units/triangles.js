/* GeoH unit 4: Triangles & congruence (matches the Geo H Unit 4 Review):
   triangle angle sum and exterior angles; isosceles and equilateral triangles; the triangle inequality;
   SSS, SAS, ASA, AAS and HL; two-column congruence proofs with CPCTC. */
(() => {
const $ = s => document.querySelector(s);
const F = window.GEOFIG, C = window.GEOH_CORE;
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pk = (r, a) => a[Math.floor(r() * a.length)];
const lin = (a, b) => `${a === 1 ? '' : a === -1 ? '−' : a}x${b ? (b < 0 ? ' − ' + -b : ' + ' + b) : ''}`;

const P1 = [[40, 190], [280, 190], [120, 40]];
const ISO = [[60, 200], [260, 200], [160, 30]];
const EXT = F.tri([[30, 180], [210, 180], [110, 40]], { v: ['', '', ''], ang: ['(x² + 135)°', '', '(3x² + 13x − 20)°'], ext: { at: 1, from: 0, text: '150°' }, angD: 46, w: 340 });

const LESSONS = [
['angles', '1. Triangle angles', `${F.tri(P1, { ang: ['82°', '31°', '?'] })}<ul><li><b>Triangle Angle Sum Theorem</b>: the three interior angles add to <b>180°</b>. 82° + 31° + ? = 180° → ? = 67°.</li><li><b>Exterior Angle Theorem</b>: an exterior angle equals the <b>sum of the two remote (non-adjacent) interior angles</b>.</li><li>Review #9: the exterior angle is 150°, so (3x² + 13x − 20) + (x² + 135) = 150 → 4x² + 13x − 35 = 0 → (4x − 7)(x + 5) = 0. x = −5 gives an angle of −10°, so only <b>x = 7/4</b> works.</li><li>A triangle can have at most one right or obtuse angle. The acute angles of a right triangle are complementary.</li><li>Look for hidden facts in the diagram: vertical angles where two triangles touch (a "bowtie"), and linear pairs along a straight side.</li></ul>`, 'Exterior angle = the two FAR inside angles added. Never add the one next to it.'],
['isosceles', '2. Isosceles and equilateral triangles', `${F.tri(ISO, { v: ['B', 'C', 'A'], ticks: { AB: 1, AC: 1 }, ang: ['', '', '76°'] })}<ul><li><b>Isosceles</b>: at least two congruent sides (the <b>legs</b>). The angle between the legs is the <b>vertex angle</b>; the other two are <b>base angles</b>.</li><li><b>Base Angles Theorem</b>: if two sides are congruent, the angles <b>opposite</b> them are congruent. <b>Converse</b>: if two angles are congruent, the sides opposite them are congruent.</li><li>Vertex 76° → base angles (180 − 76) ÷ 2 = <b>52°</b> each. Base angle 35°... careful: if the 35° is the vertex angle, each base angle is 72.5°.</li><li><b>Equilateral</b> ⇔ <b>equiangular</b>: every angle is 60°.</li><li>A <b>right isosceles</b> triangle has angles 45°, 45°, 90°.</li><li>Review #10: ∠C = 39° and ∠B = 102°, so ∠A = 39°. ∠A ≅ ∠C, so the sides opposite them match: BC = AB = 13, so a = 13, AC = 20, perimeter = 46.</li></ul>`, 'Congruent sides ↔ congruent OPPOSITE angles. Find which angle "faces" each side.'],
['inequality', '3. The triangle inequality', `<ul><li>The sum of any two sides must be <b>greater than</b> the third side. Quick check: the two <b>shortest</b> sides must add to more than the longest.</li><li>16, 30, 45: 16 + 30 = 46 &gt; 45 → <b>yes</b>. 9, 17, 28: 9 + 17 = 26 &lt; 28 → <b>no</b>. If the sum <i>equals</i> the third side, it collapses into a line: no triangle.</li><li><b>Third-side range</b>: difference &lt; third side &lt; sum. With 17 and 36: <b>19 &lt; x &lt; 53</b>.</li><li>With expressions (review #15: 6x − 11, 3x − 1, 2x + 3), write all three inequalities and keep the strictest bounds: 6x − 11 &lt; 5x + 2 → x &lt; 13; 3x − 1 &lt; 8x − 8 → x &gt; 7/5; 2x + 3 &lt; 9x − 12 → x &gt; 15/7. Answer: <b>15/7 &lt; x &lt; 13</b> (every side is then positive too).</li><li>The <b>longest side</b> is opposite the <b>largest angle</b>, and the shortest side is opposite the smallest angle.</li></ul>`, 'Two short sides must "reach" past the long side. Equal does not count.'],
['congruence', '4. Congruence shortcuts', `<ul><li><b>SSS</b>: three pairs of congruent sides.</li><li><b>SAS</b>: two sides and the angle <b>between</b> them (included angle).</li><li><b>ASA</b>: two angles and the side <b>between</b> them.</li><li><b>AAS</b>: two angles and a side <b>not</b> between them.</li><li><b>HL</b>: right triangles with congruent <b>hypotenuses</b> and one pair of congruent <b>legs</b>.</li><li><b>Not shortcuts</b>: SSA (ASS) and AAA. AAA only proves the triangles are similar.</li><li>Free pieces hiding in diagrams: a <b>shared side</b> (Reflexive Property), <b>vertical angles</b>, angles from <b>parallel lines</b>, right angles from <b>perpendicular</b> lines, halves from a <b>midpoint</b> or <b>bisector</b>.</li></ul>`, 'Mark the diagram first: tick marks for sides, arcs for angles. Then read the letters in order (S-A-S) around the triangle.'],
['proofs', '5. Congruence proofs and CPCTC', `<ul><li><b>CPCTC</b>: Corresponding Parts of Congruent Triangles are Congruent. Use it only <b>after</b> you have proved the triangles congruent.</li><li>Typical plan: Given → find the missing pieces (reflexive, vertical angles, parallel lines, midpoint) → SSS/SAS/ASA/AAS/HL → CPCTC → finish with a definition (bisector, midpoint, isosceles, parallel by a converse).</li><li>#16 (∠T ≅ ∠Z, ∠TXY ≅ ∠ZYX): XY ≅ YX by the Reflexive Property, so <b>AAS</b>.</li><li>#17 (RS ≅ RT, ∠S ≅ ∠T): ∠R ≅ ∠R (Reflexive), so <b>ASA</b>.</li><li>#18/#27 (two pairs of sides given): the shared side gives the third pair, so <b>SSS</b>. In #27, CPCTC gives ∠XDC ≅ ∠XCD, and by the converse of the Base Angles Theorem XD ≅ XC: △DXC is isosceles.</li><li>#21 (CD ⊥ AB, AC ≅ CB): right angles at D and CD ≅ CD, so <b>HL</b>; then ∠ACD ≅ ∠BCD by CPCTC, so CD bisects ∠ACB.</li><li>#23: add HJ to both GH and JK (Segment Addition) to get GJ ≅ KH, then <b>SAS</b> with ∠G ≅ ∠K and GO ≅ MK. CPCTC gives ∠OJG ≅ ∠MHK, so NH ≅ NJ (converse of Base Angles) and △HNJ is isosceles.</li></ul>`, 'CPCTC never comes first. Prove the triangles congruent, THEN use CPCTC.']];

const CARDS = [
['Triangle Angle Sum Theorem', 'The interior angles of a triangle add to 180°.'],
['Exterior Angle Theorem', 'An exterior angle equals the sum of the two remote interior angles.'],
['Isosceles triangle', 'At least two congruent sides (legs); the third side is the base.'],
['Base Angles Theorem', 'If two sides of a triangle are congruent, the angles opposite them are congruent.'],
['Converse of Base Angles Theorem', 'If two angles of a triangle are congruent, the sides opposite them are congruent.'],
['Equilateral triangle', 'All sides congruent; also equiangular, every angle 60°.'],
['Triangle Inequality Theorem', 'Any two sides add to more than the third side.'],
['Third side range', 'Difference of the two sides < third side < sum.'],
['Side–angle order', 'The longest side is opposite the largest angle.'],
['SSS', 'Three pairs of congruent sides → congruent triangles.'],
['SAS', 'Two sides and the included angle.'],
['ASA', 'Two angles and the included side.'],
['AAS', 'Two angles and a non-included side.'],
['HL', 'Right triangles with congruent hypotenuses and one pair of congruent legs.'],
['CPCTC', 'Corresponding Parts of Congruent Triangles are Congruent.'],
['Reflexive Property (congruence)', 'A shared side or angle is congruent to itself.'],
['Not valid shortcuts', 'SSA and AAA do not prove triangles congruent.']
];

const RIGHTISO = F.tri([[60, 40], [60, 190], [220, 190]], { v: ['A', 'N', 'G'], ticks: { AN: 1, NG: 1 }, right: 1 });
const Q = [
/* angles */
['angles', 'Two angles of a triangle are 82° and 31°. What is the third angle?', ['67°', '113°', '57°', '77°'], '180 − 82 − 31 = 67.', F.tri(P1, { ang: ['82°', '31°', '?'] })],
['angles', 'A triangle has angles 28°, 53° and x° at one vertex, and y is the exterior angle next to x. Find y.', ['81°', '99°', '28°', '53°'], 'Exterior angle = sum of the remote interiors: 28 + 53 = 81°. (x = 99°.)'],
['angles', 'In the figure, the exterior angle is 150°. Find all possible values of x.', ['x = 7/4 only', 'x = −5 only', 'x = 7/4 or x = −5', 'x = 5 or x = −7/4'], '(3x² + 13x − 20) + (x² + 135) = 150 → 4x² + 13x − 35 = 0 → (4x − 7)(x + 5) = 0. x = −5 makes 3x² + 13x − 20 = −10°, which is impossible.', EXT],
['angles', 'An exterior angle of a triangle is 125° and one remote interior angle is 48°. Find the other remote interior angle.', ['77°', '55°', '173°', '83°'], '125 = 48 + x → x = 77°.'],
['angles', 'The acute angles of a right triangle are (2x + 4)° and (3x + 1)°. Find x.', ['17', '35', '19', '25'], 'The acute angles are complementary: 5x + 5 = 90 → x = 17.'],
['angles', 'Can a triangle have two obtuse angles?', ['No, their sum alone would be over 180°', 'Yes, if the third angle is very small', 'Yes, but only in an isosceles triangle', 'No, because obtuse angles are never in triangles'], 'Two angles over 90° already add to more than 180°.'],
['angles', 'Two triangles meet at a point like a bowtie. One has angles 82° and 31°. Why does the angle p across from the third angle also equal 67°?', ['Vertical angles are congruent', 'Alternate interior angles are congruent', 'The triangles are congruent', 'The Exterior Angle Theorem'], 'The third angle (180 − 82 − 31 = 67°) and p are vertical angles.'],
/* isosceles */
['isosceles', 'An isosceles triangle has a vertex angle of 76°. What is each base angle?', ['52°', '76°', '104°', '38°'], '(180 − 76) ÷ 2 = 52.', F.tri(ISO, { v: ['B', 'C', 'A'], ticks: { AB: 1, AC: 1 }, ang: ['', '', '76°'] })],
['isosceles', 'An isosceles triangle has a vertex angle of 35°. What is each base angle m?', ['72.5°', '35°', '145°', '55°'], '(180 − 35) ÷ 2 = 72.5.', F.tri(ISO, { v: ['B', 'C', 'A'], ticks: { AB: 1, AC: 1 }, ang: ['m', '', '35°'] })],
['isosceles', 'In △RTI, TR ≅ TI and m∠R = 58°. Find m∠T.', ['64°', '58°', '122°', '61°'], '∠I ≅ ∠R = 58° (Base Angles), so m∠T = 180 − 116 = 64°.', F.tri([[40, 190], [280, 190], [160, 30]], { v: ['R', 'I', 'T'], ticks: { RT: 1, IT: 1 }, ang: ['58°', '', ''] })],
['isosceles', 'In right △ANG, AN ≅ NG and ∠N is the right angle. Find m∠G.', ['45°', '90°', '60°', '30°'], 'The base angles are congruent and complementary: 90 ÷ 2 = 45°.', RIGHTISO],
['isosceles', 'In △ABC, m∠B = 102°, m∠C = 39°, AB = 13 cm, BC = a and AC = a + 7. Find the perimeter.', ['46 cm', '59 cm', '39 cm', '53 cm'], 'm∠A = 39° = m∠C, so the sides opposite them are equal: BC = AB = 13. AC = 20, perimeter = 13 + 13 + 20 = 46 cm.', F.tri([[80, 20], [210, 120], [80, 200]], { v: ['A', 'B', 'C'], side: { AB: '13 cm', BC: 'a', CA: 'a + 7 cm' }, ang: ['', '102°', '39°'], angD: 30 })],
['isosceles', 'Isosceles △QRS has QR = QS = y + 31, RS = y, m∠R = 68° and a perimeter of 344 cm. Find m∠Q and QR.', ['44° and 125 cm', '68° and 94 cm', '44° and 94 cm', '56° and 125 cm'], '∠S ≅ ∠R = 68°, so m∠Q = 44°. 3y + 62 = 344 → y = 94, so QR = 125 cm.'],
['isosceles', 'In a triangle, two angles are congruent. What can you conclude?', ['The sides opposite those angles are congruent', 'The triangle is equilateral', 'The triangle is a right triangle', 'The sides next to those angles are congruent'], 'Converse of the Base Angles Theorem.'],
['isosceles', 'What is each angle of an equilateral triangle?', ['60°', '90°', '45°', '120°'], 'Equilateral triangles are equiangular: 180 ÷ 3.'],
/* inequality */
['inequality', 'Can 16 cm, 30 cm and 45 cm be the sides of a triangle?', ['Yes, because 16 + 30 > 45', 'No, because 16 + 30 < 45', 'No, because 45 is the largest side', 'Yes, because 45 − 30 < 16 is false'], 'The two shorter sides add to 46, which is more than 45.'],
['inequality', 'Can 9 km, 17 km and 28 km be the sides of a triangle?', ['No, because 9 + 17 < 28', 'Yes, because 9 + 28 > 17', 'Yes, because all three are positive', 'No, because 28 is even'], 'The two shorter sides add to 26, which does not reach 28.'],
['inequality', 'Two sides of a triangle are 17 and 36. Which interval gives the possible third side x?', ['19 < x < 53', '17 < x < 36', '0 < x < 53', '19 ≤ x ≤ 53'], 'Difference < x < sum: 36 − 17 = 19 and 36 + 17 = 53. The ends are not allowed.'],
['inequality', 'The sides of △TUV are 6x − 11, 3x − 1 and 2x + 3. Find the interval of possible x.', ['15/7 < x < 13', '7/5 < x < 13', 'x > 15/7', '11/6 < x < 13'], 'x < 13 from 6x − 11 < 5x + 2; x > 7/5 from 3x − 1 < 8x − 8; x > 15/7 from 2x + 3 < 9x − 12. Keep the strictest: 15/7 < x < 13.'],
['inequality', 'In △ABC, m∠A = 50°, m∠B = 70° and m∠C = 60°. Which side is longest?', ['AC', 'AB', 'BC', 'They are all equal'], 'The longest side is opposite the largest angle, ∠B, which is side AC.'],
['inequality', 'Which set of lengths could NOT form a triangle?', ['4, 5, 9', '5, 6, 10', '3, 4, 6', '7, 7, 13'], '4 + 5 = 9 is not greater than 9: the sides would lie flat.'],
/* congruence */
['congruence', 'Given ∠T ≅ ∠Z and ∠TXY ≅ ∠ZYX in triangles TXY and ZYX that share side XY. Which shortcut proves △TXY ≅ △ZYX?', ['AAS', 'ASA', 'SAS', 'HL'], 'Two angles plus the shared side XY (Reflexive), which is not between ∠T and ∠TXY.'],
['congruence', 'Given RS ≅ RT and ∠S ≅ ∠T for △RSV and △RTU, which share ∠R. Which shortcut proves them congruent?', ['ASA', 'AAS', 'SAS', 'SSS'], '∠R ≅ ∠R (Reflexive), RS ≅ RT, ∠S ≅ ∠T: the side is between the two angles.'],
['congruence', 'In rectangle-like figure ABCD, AB ≅ CD and AC ≅ BD. Which shortcut proves △ABC ≅ △DCB?', ['SSS', 'SAS', 'HL', 'ASA'], 'BC ≅ CB by the Reflexive Property gives the third pair of sides.'],
['congruence', 'CD ⊥ AB and AC ≅ CB. Which shortcut proves △ACD ≅ △BCD?', ['HL', 'SSS', 'ASA', 'SSA'], 'Both are right triangles; hypotenuses AC ≅ BC and leg CD ≅ CD.', F.tri([[30, 170], [290, 170], [160, 50]], { v: ['A', 'B', 'C'] }).replace('</svg>', '<path d="M160 50V170" stroke="currentColor" stroke-width="2.2"/><path d="M160 158h12v12" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="160" y="192" font-size="15" font-weight="700" text-anchor="middle" font-style="italic" fill="currentColor">D</text></svg>')],
['congruence', 'Which of these is NOT a valid way to prove triangles congruent?', ['SSA', 'SAS', 'ASA', 'HL'], 'Two sides and a non-included angle can make two different triangles.'],
['congruence', 'Two triangles have all three pairs of angles congruent. What can you conclude?', ['They are similar, but not necessarily congruent', 'They are congruent by AAA', 'They are congruent by ASA', 'They must be equilateral'], 'AAA fixes the shape but not the size.'],
['congruence', 'PS ≅ RS and ∠PSQ ≅ ∠RSQ, with T on segment SQ. Which shortcut proves △PST ≅ △RST?', ['SAS', 'SSS', 'AAS', 'HL'], 'PS ≅ RS, the included angle at S, and ST ≅ ST (Reflexive).'],
/* proofs */
['proofs', 'In a proof, when can you use CPCTC?', ['Only after proving the two triangles congruent', 'As the first step after the Given', 'Whenever two sides look equal', 'Only in right triangles'], 'CPCTC is about parts of triangles you have already proved congruent.'],
['proofs', 'Two triangles share side XY. What is the reason for "XY ≅ XY"?', ['Reflexive Property of Congruence', 'Symmetric Property', 'CPCTC', 'Definition of midpoint'], 'Anything is congruent to itself.'],
['proofs', 'T is the midpoint of GU and GI ∥ SU. Which pair of facts, with GT ≅ UT, proves △GTI ≅ △UTS by ASA?', ['∠G ≅ ∠U (alternate interior) and ∠GTI ≅ ∠UTS (vertical)', '∠G ≅ ∠U (corresponding) and GI ≅ SU', '∠I ≅ ∠S (vertical) and TI ≅ TS', 'GI ≅ SU and TI ≅ TS'], 'The parallel lines give alternate interior angles at G and U, and the angles at T are vertical. The side GT ≅ UT is between them.'],
['proofs', 'After proving △GTI ≅ △UTS, how do you finish "Prove: T is the midpoint of SI"?', ['IT ≅ ST by CPCTC, so T is the midpoint by definition', 'GT ≅ UT by the Given', 'SI ≅ SI by the Reflexive Property', 'T is the midpoint by the Segment Addition Postulate'], 'CPCTC gives the two halves congruent; the definition of midpoint finishes it.'],
['proofs', 'GH ≅ JK, with G, H, J, K in order on a line. Which reason gives GJ ≅ KH?', ['Segment Addition (add HJ to both)', 'CPCTC', 'Vertical Angles Theorem', 'Reflexive Property alone'], 'GH + HJ = GJ and JK + HJ = HK, and the pieces are congruent.'],
['proofs', 'After △ADC ≅ △BCD, CPCTC gives ∠XDC ≅ ∠XCD. Which reason proves XD ≅ XC (so △DXC is isosceles)?', ['Converse of the Base Angles Theorem', 'Base Angles Theorem', 'CPCTC', 'SSS'], 'Two congruent angles in △DXC mean the sides opposite them are congruent.'],
['proofs', 'AF ⊥ FC, BE ⊥ DE, FA ≅ DE and AB ≅ CD. After proving △AFC ≅ △DEB by HL, how do you get AF ∥ DE?', ['∠A ≅ ∠D by CPCTC, then the Converse of the Alternate Interior Angles Theorem', '∠A ≅ ∠D by CPCTC, then the Alternate Interior Angles Theorem', 'AF ≅ DE, so they are parallel', 'All right angles are congruent'], 'You are proving lines parallel, so you need the converse.']
];


const S = F.shape;
const PROOFS = [
  { id: 'p16', title: 'Review #16', given: '∠T ≅ ∠Z, ∠TXY ≅ ∠ZYX', prove: '△TXY ≅ △ZYX',
    fig: S({ X: [60, 30], T: [260, 30], Y: [60, 190], Z: [260, 190] }, ['XT', 'XY', 'YZ', 'XZ', 'YT']),
    steps: [['∠T ≅ ∠Z; ∠TXY ≅ ∠ZYX', 'Given'], ['XY ≅ YX', 'Reflexive Property of Congruence'], ['△TXY ≅ △ZYX', 'AAS']] },
  { id: 'p17', title: 'Review #17', given: 'RS ≅ RT, ∠S ≅ ∠T', prove: '△RSV ≅ △RTU',
    fig: S({ R: [70, 20], S: [70, 200], T: [300, 110], V: [162, 56], U: [70, 119] }, ['RS', 'RT', 'SV', 'TU'], { lab: { V: [4, -14], U: [-14, 0] } }),
    steps: [['RS ≅ RT; ∠S ≅ ∠T', 'Given'], ['∠R ≅ ∠R', 'Reflexive Property of Congruence'], ['△RSV ≅ △RTU', 'ASA']] },
  { id: 'p18', title: 'Review #18', given: 'AB ≅ CD, AC ≅ BD', prove: '△ABC ≅ △DCB',
    fig: S({ A: [40, 190], B: [40, 40], C: [280, 40], D: [280, 190] }, ['AB', 'BC', 'CD', 'DA', 'AC', 'BD']),
    steps: [['AB ≅ CD; AC ≅ BD', 'Given'], ['BC ≅ CB', 'Reflexive Property of Congruence'], ['△ABC ≅ △DCB', 'SSS']] },
  { id: 'p19', title: 'Review #19', given: 'AB ≅ CB, AD ≅ CD', prove: 'BD bisects ∠ABC and ∠ADC',
    fig: S({ A: [40, 110], B: [160, 30], C: [280, 110], D: [160, 190] }, ['AB', 'BC', 'CD', 'DA', 'BD'], { ticks: { AB: 1, BC: 1, AD: 2, CD: 2 } }),
    steps: [['AB ≅ CB; AD ≅ CD', 'Given'], ['BD ≅ BD', 'Reflexive Property of Congruence'], ['△ABD ≅ △CBD', 'SSS'], ['∠ABD ≅ ∠CBD and ∠ADB ≅ ∠CDB', 'CPCTC'], ['BD bisects ∠ABC and ∠ADC', 'Definition of angle bisector']] },
  { id: 'p20', title: 'Review #20', given: 'T is the midpoint of GU, GI ∥ SU', prove: 'T is the midpoint of SI',
    fig: S({ G: [140, 20], I: [280, 40], T: [145, 110], U: [150, 200], S: [10, 180] }, ['GI', 'GU', 'SI', 'SU'], { lab: { T: [16, 0], S: [4, 18] } }),
    steps: [['T is the midpoint of GU; GI ∥ SU', 'Given'], ['GT ≅ UT', 'Definition of midpoint'], ['∠G ≅ ∠U', 'Alternate Interior Angles Theorem'], ['∠GTI ≅ ∠UTS', 'Vertical Angles Theorem'], ['△GTI ≅ △UTS', 'ASA'], ['IT ≅ ST', 'CPCTC'], ['T is the midpoint of SI', 'Definition of midpoint']] },
  { id: 'p21', title: 'Review #21', given: 'CD ⊥ AB, AC ≅ CB', prove: 'CD bisects ∠ACB',
    fig: S({ A: [30, 170], B: [290, 170], C: [160, 50], D: [160, 170] }, ['AB', 'AC', 'BC', 'CD'], { right: [['B', 'D', 'C']], lab: { D: [0, 16] } }),
    steps: [['CD ⊥ AB; AC ≅ CB', 'Given'], ['∠ADC and ∠BDC are right angles', 'Definition of perpendicular lines'], ['△ADC and △BDC are right triangles', 'Definition of a right triangle'], ['CD ≅ CD', 'Reflexive Property of Congruence'], ['△ADC ≅ △BDC', 'HL'], ['∠ACD ≅ ∠BCD', 'CPCTC'], ['CD bisects ∠ACB', 'Definition of angle bisector']] },
  { id: 'p23', title: 'Review #23', given: 'GH ≅ JK, ∠G ≅ ∠K, GO ≅ MK', prove: '△HNJ is isosceles',
    fig: S({ G: [20, 160], H: [110, 160], J: [210, 160], K: [300, 160], O: [80, 40], M: [240, 40], N: [160, 114] }, ['GK', 'GO', 'OJ', 'KM', 'MH'], { lab: { H: [0, 18], J: [0, 18], N: [0, -16] } }),
    steps: [['GH ≅ JK; ∠G ≅ ∠K; GO ≅ MK', 'Given'], ['GH = JK', 'Definition of congruent segments'], ['GH + HJ = JK + HJ', 'Addition Property of Equality'], ['GH + HJ = GJ and HJ + JK = HK', 'Segment Addition Postulate'], ['GJ = HK', 'Substitution Property'], ['GJ ≅ HK', 'Definition of congruent segments'], ['△GOJ ≅ △KMH', 'SAS'], ['∠OJG ≅ ∠MHK', 'CPCTC'], ['NH ≅ NJ', 'Converse of the Base Angles Theorem'], ['△HNJ is isosceles', 'Definition of isosceles triangle']] },
  { id: 'p26', title: 'Review #26', given: 'PS ≅ RS, ∠PSQ ≅ ∠RSQ', prove: 'QT bisects ∠PTR',
    fig: S({ Q: [160, 20], P: [40, 70], R: [280, 70], T: [160, 95], S: [160, 200] }, ['PQ', 'QR', 'PS', 'RS', 'QS', 'PT', 'RT'], { lab: { T: [14, 10] } }),
    steps: [['PS ≅ RS; ∠PSQ ≅ ∠RSQ', 'Given'], ['ST ≅ ST', 'Reflexive Property of Congruence'], ['△PST ≅ △RST', 'SAS'], ['∠PTS ≅ ∠RTS', 'CPCTC'], ['∠PTQ and ∠PTS form a linear pair; ∠RTQ and ∠RTS form a linear pair', 'Definition of a linear pair'], ['∠PTQ ≅ ∠RTQ', 'Congruent Supplements Theorem'], ['QT bisects ∠PTR', 'Definition of angle bisector']] },
  { id: 'p27', title: 'Review #27', given: 'AC ≅ BD, AD ≅ BC', prove: '△DXC is isosceles',
    fig: S({ A: [40, 40], B: [280, 40], C: [220, 170], D: [100, 170], X: [160, 127] }, ['AB', 'BC', 'CD', 'DA', 'AC', 'BD'], { lab: { X: [0, -16] } }),
    steps: [['AC ≅ BD; AD ≅ BC', 'Given'], ['DC ≅ CD', 'Reflexive Property of Congruence'], ['△ADC ≅ △BCD', 'SSS'], ['∠ACD ≅ ∠BDC', 'CPCTC'], ['XD ≅ XC', 'Converse of the Base Angles Theorem'], ['△DXC is isosceles', 'Definition of isosceles triangle']] }
];

const GENS = [
['angles', r => {
  const A = ri(r, 25, 85), B = ri(r, 25, 175 - A - 20), X = 180 - A - B;
  return [`Two angles of a triangle measure ${A}° and ${B}°. What is the exterior angle at the third vertex?`, C.distinct4(`${A + B}°`, [`${X}°`, `${180 - A}°`, `${180 - B}°`, `${A + B + 10}°`], r),
    `Exterior angle = sum of the two remote interior angles = ${A} + ${B} = ${A + B}°. (The interior angle there is ${X}°.)`, F.tri(P1, { ang: [A + '°', B + '°', ''], ext: { at: 2, from: 0, text: '?' } })];
}],
['angles', r => {
  const x = ri(r, 5, 20), a = ri(r, 1, 4), b = ri(r, 1, 4), c = ri(r, 1, 3), p = ri(r, 5, 30), q = ri(r, 5, 30), s = 180 - (a + b + c) * x - p - q;
  if (c * x + s < 10) return GENS[1][1](r);
  return [`The angles of a triangle are (${lin(a, p)})°, (${lin(b, q)})° and (${lin(c, s)})°. Find x.`, C.distinct4(String(x), [String(x + 2), String(x - 2), String(Math.round(180 / (a + b + c))), String(2 * x)], r),
    `Add them and set equal to 180: ${a + b + c}x + ${p + q + s} = 180 → x = ${x}. (The angles are ${a * x + p}°, ${b * x + q}° and ${c * x + s}°.)`];
}],
['isosceles', r => {
  const vtx = r() < .5, v = vtx ? 2 * ri(r, 10, 75) : ri(r, 20, 85), base = vtx ? (180 - v) / 2 : v, top = vtx ? v : 180 - 2 * v;
  return [vtx ? `An isosceles triangle has a vertex angle of ${v}°. Find each base angle.` : `An isosceles triangle has a base angle of ${v}°. Find the vertex angle.`, C.distinct4(`${vtx ? base : top}°`, [`${vtx ? 180 - v : v}°`, `${vtx ? v : (180 - v) / 2}°`, `${vtx ? 90 - v : 180 - v}°`, `${(vtx ? base : top) + 10}°`, `${(vtx ? base : top) + 20}°`, `${Math.abs((vtx ? base : top) - 15)}°`].map(s => s.replace('-', '−')), r),
    vtx ? `Base angles are congruent: (180 − ${v}) ÷ 2 = ${base}°.` : `Both base angles are ${v}°: 180 − 2·${v} = ${top}°.`, F.tri(ISO, { v: ['B', 'C', 'A'], ticks: { AB: 1, AC: 1 }, ang: vtx ? ['', '', v + '°'] : [v + '°', '', ''] })];
}],
['inequality', r => {
  const a = ri(r, 3, 40), b = ri(r, a + 1, 60);
  return [`Two sides of a triangle are ${a} and ${b}. Which interval gives every possible length x of the third side?`, C.distinct4(`${b - a} < x < ${a + b}`, [`${b - a} ≤ x ≤ ${a + b}`, `${a} < x < ${b}`, `0 < x < ${a + b}`, `${b} < x < ${a + b}`], r), `Difference < x < sum: ${b} − ${a} = ${b - a} and ${b} + ${a} = ${a + b}.`];
}],
['inequality', r => {
  const a = ri(r, 3, 30), b = ri(r, 3, 30), mode = ri(r, 0, 2), c = mode === 0 ? a + b + ri(r, 0, 5) : a + b - ri(r, 1, Math.min(a, b) - 1 || 1);
  const ok = a + b > c && a + c > b && b + c > a, sides = [a, b, c].sort((x, y) => x - y);
  return [`Can ${sides.join(', ')} be the side lengths of a triangle?`, C.distinct4(ok ? `Yes, because ${sides[0]} + ${sides[1]} > ${sides[2]}` : `No, because ${sides[0]} + ${sides[1]} ${sides[0] + sides[1] === sides[2] ? '=' : '<'} ${sides[2]}`,
    ok ? [`No, because ${sides[0]} + ${sides[1]} < ${sides[2]}`, `No, because ${sides[2]} is the longest side`, `No, because ${sides[2]} − ${sides[1]} < ${sides[0]}`] : [`Yes, because ${sides[0]} + ${sides[2]} > ${sides[1]}`, `Yes, because all the sides are positive`, `Yes, because ${sides[1]} + ${sides[2]} > ${sides[0]}`, `Yes, because ${sides[2]} − ${sides[1]} < ${sides[0]}`, `Yes, because ${sides[2]} is less than ${sides[0] + sides[1] + 1}`], r),
    `Check the two shortest sides against the longest: ${sides[0]} + ${sides[1]} = ${sides[0] + sides[1]}, which is ${ok ? 'more than' : sides[0] + sides[1] === sides[2] ? 'only equal to' : 'less than'} ${sides[2]}.`];
}],
['inequality', r => {
  const ang = [ri(r, 30, 80), ri(r, 30, 80)]; ang.push(180 - ang[0] - ang[1]);
  if (new Set(ang).size < 3 || ang[2] < 10) return GENS[5][1](r);
  const V = ['A', 'B', 'C'], opp = ['BC', 'AC', 'AB'], big = r() < .5, i = ang.indexOf(big ? Math.max(...ang) : Math.min(...ang));
  return [`In △ABC, m∠A = ${ang[0]}°, m∠B = ${ang[1]}° and m∠C = ${ang[2]}°. Which side is ${big ? 'longest' : 'shortest'}?`, C.distinct4(opp[i], opp.concat(['AB = BC']), r), `The ${big ? 'longest' : 'shortest'} side is opposite the ${big ? 'largest' : 'smallest'} angle, ∠${V[i]} (${ang[i]}°): side ${opp[i]}.`];
}],
['congruence', r => {
  const S = [['SSS', 'three pairs of congruent sides'], ['SAS', 'two pairs of congruent sides and the congruent angles between them'], ['ASA', 'two pairs of congruent angles and the congruent sides between them'], ['AAS', 'two pairs of congruent angles and a pair of congruent sides that are not between them'], ['HL', 'two right triangles with congruent hypotenuses and one pair of congruent legs'], ['not enough information (SSA)', 'two pairs of congruent sides and a pair of congruent angles that are not between them'], ['not enough information (AAA)', 'three pairs of congruent angles and no congruent sides']];
  const [ans, d] = pk(r, S);
  return [`Two triangles have ${d}. Which is true?`, C.distinct4(ans.startsWith('not') ? 'Not enough information to prove congruence' : `They are congruent by ${ans}`, S.filter(s => s[0] !== ans).map(s => s[0].startsWith('not') ? 'Not enough information to prove congruence' : `They are congruent by ${s[0]}`), r),
    ans.startsWith('not') ? `${ans.slice(-4, -1)} is not a congruence shortcut.` : `That is exactly the ${ans} pattern.`];
}]
];

const EXPLORE = `<h2>Triangle builder</h2>
<p class="muted">Set three side lengths. See whether a triangle exists, what its angles are, and how the biggest angle always faces the longest side.</p>
<div class="grid2"><div class="panel" id="bFig"></div>
<div class="panel soft sliders"><label for="ba">Side a <span id="bav"></span></label><input id="ba" type="range" min="1" max="20" value="9"><label for="bb">Side b <span id="bbv"></span></label><input id="bb" type="range" min="1" max="20" value="12"><label for="bc">Side c <span id="bcv"></span></label><input id="bc" type="range" min="1" max="20" value="15"><div id="bMsg" aria-live="polite" style="margin-top:12px"></div></div></div>`;

GEOH.units.push({
  id: 'triangles', num: '4', group: 'Unit 4', color: '#be123c', title: 'Triangles & congruence', date: '2026-11-20',
  summary: 'Triangle angle sum and exterior angles, isosceles and equilateral triangles, the triangle inequality, SSS/SAS/ASA/AAS/HL and CPCTC proofs.',
  goals: ['Find missing angles with the angle sum and the Exterior Angle Theorem, and check quadratic answers', 'Use the Base Angles Theorem and its converse in isosceles and equilateral triangles', 'Decide if three lengths make a triangle and find the range of a third side', 'Choose SSS, SAS, ASA, AAS or HL, and spot the reflexive side or vertical angles', 'Finish a proof with CPCTC and the right definition or converse'],
  topics: { angles: 'Triangle angles', isosceles: 'Isosceles & equilateral', inequality: 'Triangle inequality', congruence: 'Congruence shortcuts', proofs: 'Congruence proofs & CPCTC' },
  lessons: LESSONS, cards: CARDS, questions: Q, gens: GENS.concat(C.proofGens(PROOFS, 'proofs')), proofs: PROOFS,
  explore: { label: 'Triangle builder', html: EXPLORE, init() {
    const draw = () => {
      const a = +$('#ba').value, b = +$('#bb').value, c = +$('#bc').value;
      $('#bav').textContent = a; $('#bbv').textContent = b; $('#bcv').textContent = c;
      const s = [a, b, c].slice().sort((x, y) => x - y);
      if (s[0] + s[1] <= s[2]) {
        $('#bFig').innerHTML = `<svg viewBox="0 0 320 120" class="qsvg" role="img" aria-label="The sides cannot close into a triangle"><path d="M20 90H${20 + s[2] * 14}" stroke="currentColor" stroke-width="3"/><path d="M20 90l${s[0] * 14 * 0.8} -${s[0] * 14 * 0.6}" stroke="#be123c" stroke-width="3"/><path d="M${20 + s[2] * 14} 90l-${s[1] * 14 * 0.8} -${s[1] * 14 * 0.6}" stroke="#be123c" stroke-width="3"/></svg>`;
        $('#bMsg').innerHTML = `<h3>No triangle</h3><p>${s[0]} + ${s[1]} = ${s[0] + s[1]}, which is ${s[0] + s[1] === s[2] ? 'only equal to' : 'less than'} ${s[2]}. The two short sides can't reach each other.</p><p class="muted">For these two sides the third must be between ${Math.abs(a - b)} and ${a + b} (not including the ends) when c is the one that changes.</p>`;
        return;
      }
      const A = Math.acos((b * b + c * c - a * a) / (2 * b * c)), B = Math.acos((a * a + c * c - b * b) / (2 * a * c));
      const k = 210 / Math.max(a, b, c), P = [[50, 190], [50 + c * k, 190], [50 + b * k * Math.cos(A), 190 - b * k * Math.sin(A)]];
      const d = x => Math.round(x * 1800 / Math.PI) / 10, angs = [d(A), d(B), +(180 - d(A) - d(B)).toFixed(1)];
      $('#bFig').innerHTML = F.tri(P, { side: { AB: 'c = ' + c, BC: 'a = ' + a, CA: 'b = ' + b }, ang: angs.map(x => x + '°'), angD: 30, h: 230 });
      const big = angs.indexOf(Math.max(...angs));
      $('#bMsg').innerHTML = `<h3>It's a triangle</h3><p>${s[0]} + ${s[1]} = ${s[0] + s[1]} &gt; ${s[2]}. Angles: ∠A = ${angs[0]}°, ∠B = ${angs[1]}°, ∠C = ${angs[2]}° (sum 180°).</p><p>The largest angle, ∠${'ABC'[big]}, is opposite the longest side, ${'abc'[big]} = ${[a, b, c][big]}.</p><p class="muted">${a === b && b === c ? 'Equilateral: every angle is 60°.' : a === b || b === c || a === c ? 'Isosceles: the angles opposite the equal sides match.' : 'Scalene: all sides and angles are different.'} ${Math.abs(Math.max(...angs) - 90) < 0.05 ? 'Right triangle!' : Math.max(...angs) > 90 ? 'Obtuse triangle.' : 'Acute triangle.'}</p>`;
    };
    ['#ba', '#bb', '#bc'].forEach(s => { $(s).oninput = draw; }); draw();
  } }
});
})();
