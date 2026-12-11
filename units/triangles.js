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
['isosceles', '2. Isosceles and equilateral triangles', `${F.tri(ISO, { v: ['B', 'C', 'A'], ticks: { AB: 1, AC: 1 }, ang: ['', '', '76°'] })}<ul><li><b>Isosceles</b>: at least two congruent sides (the <b>legs</b>). The angle between the legs is the <b>vertex angle</b>; the other two are <b>base angles</b>.</li><li><b>Base Angles Theorem</b>: if two sides are congruent, the angles <b>opposite</b> them are congruent. <b>Converse</b>: if two angles are congruent, the sides opposite them are congruent.</li><li>Vertex 76° → base angles (180 − 76) ÷ 2 = <b>52°</b> each. Vertex 35° → base angles (180 − 35) ÷ 2 = <b>72.5°</b> each. Always check whether the given angle is the vertex or a base angle.</li><li><b>Equilateral</b> ⇔ <b>equiangular</b>: every angle is 60°.</li><li>A <b>right isosceles</b> triangle has angles 45°, 45°, 90°.</li><li>Review #10: ∠C = 39° and ∠B = 102°, so ∠A = 39°. ∠A ≅ ∠C, so the sides opposite them match: BC = AB = 13, so a = 13, AC = 20, perimeter = 46.</li></ul>`, 'Congruent sides ↔ congruent OPPOSITE angles. Find which angle "faces" each side.'],
['inequality', '3. The triangle inequality', `<ul><li>The sum of any two sides must be <b>greater than</b> the third side. Quick check: the two <b>shortest</b> sides must add to more than the longest.</li><li>16, 30, 45: 16 + 30 = 46 &gt; 45 → <b>yes</b>. 9, 17, 28: 9 + 17 = 26 &lt; 28 → <b>no</b>. If the sum <i>equals</i> the third side, it collapses into a line: no triangle.</li><li><b>Third-side range</b>: difference &lt; third side &lt; sum. With 17 and 36: <b>19 &lt; x &lt; 53</b>.</li><li>With expressions (review #15: 6x − 11, 3x − 1, 2x + 3), write all three inequalities and keep the strictest bounds: 6x − 11 &lt; 5x + 2 → x &lt; 13; 3x − 1 &lt; 8x − 8 → x &gt; 7/5; 2x + 3 &lt; 9x − 12 → x &gt; 15/7. Answer: <b>15/7 &lt; x &lt; 13</b> (every side is then positive too).</li><li>The <b>longest side</b> is opposite the <b>largest angle</b>, and the shortest side is opposite the smallest angle.</li></ul>`, 'Two short sides must "reach" past the long side. Equal does not count.'],
['congruence', '4. Congruence shortcuts', `<ul><li><b>SSS</b>: three pairs of congruent sides.</li><li><b>SAS</b>: two sides and the angle <b>between</b> them (included angle).</li><li><b>ASA</b>: two angles and the side <b>between</b> them.</li><li><b>AAS</b>: two angles and a side <b>not</b> between them.</li><li><b>HL</b>: right triangles with congruent <b>hypotenuses</b> and one pair of congruent <b>legs</b>.</li><li><b>Not shortcuts</b>: SSA (ASS) and AAA. AAA only proves the triangles are similar.</li><li>Free pieces hiding in diagrams: a <b>shared side</b> (Reflexive Property), <b>vertical angles</b>, angles from <b>parallel lines</b>, right angles from <b>perpendicular</b> lines, halves from a <b>midpoint</b> or <b>bisector</b>.</li></ul>`, 'Mark the diagram first: tick marks for sides, arcs for angles. Then read the letters in order (S-A-S) around the triangle.'],
['proofs', '5. Congruence proofs and CPCTC', `<ul><li><b>CPCTC</b>: Corresponding Parts of Congruent Triangles are Congruent. Use it only <b>after</b> you have proved the triangles congruent.</li><li>Typical plan: Given → find the missing pieces (reflexive, vertical angles, parallel lines, midpoint) → SSS/SAS/ASA/AAS/HL → CPCTC → finish with a definition (bisector, midpoint, isosceles, parallel by a converse).</li><li>#16 (∠T ≅ ∠Z, ∠TXY ≅ ∠ZYX): XY ≅ YX by the Reflexive Property, so <b>AAS</b>.</li><li>#17 (RS ≅ RT, ∠S ≅ ∠T): ∠R ≅ ∠R (Reflexive), so <b>ASA</b>.</li><li>#18/#27 (two pairs of sides given): the shared side gives the third pair, so <b>SSS</b>. In #27, CPCTC gives ∠XDC ≅ ∠XCD, and by the converse of the Base Angles Theorem XD ≅ XC: △DXC is isosceles.</li><li>#21 (CD ⊥ AB, AC ≅ CB): right angles at D and CD ≅ CD, so <b>HL</b>; then ∠ACD ≅ ∠BCD by CPCTC, so CD bisects ∠ACB.</li><li>#23: add HJ to both GH and JK (Segment Addition) to get GJ ≅ KH, then <b>SAS</b> with ∠G ≅ ∠K and GO ≅ MK. CPCTC gives ∠OJG ≅ ∠MHK, so NH ≅ NJ (converse of Base Angles) and △HNJ is isosceles.</li></ul>`, 'CPCTC never comes first. Prove the triangles congruent, THEN use CPCTC.']];

/* Learn tab: a worked example (revealed one step at a time) and two quick checks per lesson topic */
const TEACH = {
  angles: { ex: ['Exterior angle with algebra', 'The exterior angle at C is (4x + 6)°. The remote interior angles are (x + 20)° and (2x + 10)°. Find the exterior angle.', ['Exterior angle = sum of the two remote interior angles.', '4x + 6 = (x + 20) + (2x + 10) = 3x + 30, so x = 24.', 'Exterior angle = 4(24) + 6 = 102°.', 'Check: the interior angles are 44°, 58° and 180 − 102 = 78°, which add to 180. ✓'], 'The exterior angle is 102°'],
    check: [['A triangle has angles of 50° and 65°. What is the third angle?', ['65°', '115°', '75°', '50°'], '180 − 50 − 65 = 65.'], ['The remote interior angles are 30° and 45°. What is the exterior angle?', ['75°', '105°', '135°', '15°'], 'Add the two remote interior angles.']] },
  isosceles: { ex: ['Base angles with algebra', 'AB ≅ AC, m∠B = (2x + 4)° and m∠C = (3x − 16)°. Find m∠A.', ['AB ≅ AC, so the angles opposite them, ∠C and ∠B, are congruent.', '2x + 4 = 3x − 16, so x = 20.', 'Each base angle is 2(20) + 4 = 44°.', 'm∠A = 180 − 44 − 44 = 92°.'], 'm∠A = 92°'],
    check: [['The vertex angle of an isosceles triangle is 40°. What is each base angle?', ['70°', '40°', '140°', '80°'], '(180 − 40) ÷ 2 = 70.'], ['What is each angle of an equilateral triangle?', ['60°', '45°', '90°', '120°'], '180 ÷ 3 = 60.']] },
  inequality: { ex: ['Check and find a range', 'Can 4, 7 and 12 be sides of a triangle? And with sides 7 and 12, what can the third side be?', ['Add the two shortest: 4 + 7 = 11.', '11 is less than 12, so 4, 7, 12 cannot make a triangle.', 'Range for the third side: 12 − 7 < x < 12 + 7.', 'So 5 < x < 19.'], 'No; 5 < x < 19'],
    check: [['Can 5, 9 and 13 be sides of a triangle?', ['Yes, because 5 + 9 > 13', 'No, because 5 + 9 < 13', 'No, because 13 is odd', 'No, because 13 is more than 9'], '5 + 9 = 14, which is more than 13.'], ['Two sides are 10 and 4. Which interval gives the third side x?', ['6 < x < 14', '4 < x < 10', '6 ≤ x ≤ 14', '0 < x < 14'], 'Difference < x < sum.']] },
  congruence: { ex: ['Name the shortcut', 'AB ≅ DE, BC ≅ EF and ∠B ≅ ∠E. Which shortcut proves △ABC ≅ △DEF?', ['Mark the parts: side AB, angle B, side BC.', 'Angle B sits between sides AB and BC: it is the included angle.', 'Side, included angle, side → SAS.', 'If the angle were NOT between the sides, it would be SSA, which does not work.'], 'SAS'],
    check: [['∠A ≅ ∠D, ∠C ≅ ∠F and AB ≅ DE. Which shortcut?', ['AAS', 'ASA', 'SAS', 'SSA'], 'AB is not between ∠A and ∠C.'], ['Two right triangles have congruent hypotenuses and one pair of congruent legs. Which shortcut?', ['HL', 'SSA', 'AAA', 'ASA'], 'HL is the right-triangle shortcut.']] },
  proofs: { ex: ['A full congruence proof', 'Given RS ≅ RT and ∠S ≅ ∠T (review #17). Prove SV ≅ TU.', ['1. RS ≅ RT and ∠S ≅ ∠T — Given', '2. ∠R ≅ ∠R — Reflexive Property of Congruence', '3. △RSV ≅ △RTU — ASA (the side RS is between ∠R and ∠S)', '4. SV ≅ TU — CPCTC'], 'CPCTC comes only after the triangles are proved congruent.'],
    check: [['When can you use CPCTC?', ['Only after proving the triangles congruent', 'At the start of any proof', 'Whenever sides look equal', 'Only with SSS'], 'CPCTC talks about parts of triangles already proved congruent.'], ['Two triangles share side AC. What is the reason for AC ≅ AC?', ['Reflexive Property of Congruence', 'Symmetric Property', 'CPCTC', 'Definition of midpoint'], 'Anything is congruent to itself.']] }
};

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
['inequality', 'Can 16 cm, 30 cm and 45 cm be the sides of a triangle?', ['Yes, because 16 + 30 > 45', 'No, because 16 + 30 < 45', 'No, because 45 is the largest side', 'No, because 30 + 45 > 16'], 'The two shorter sides add to 46, which is more than 45.'],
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
['proofs', 'AF ⊥ FC, BE ⊥ DE, FA ≅ DE and AB ≅ CD. After proving △AFC ≅ △DEB by HL, how do you get AF ∥ DE?', ['∠A ≅ ∠D by CPCTC, then the Converse of the Alternate Interior Angles Theorem', '∠A ≅ ∠D by CPCTC, then the Alternate Interior Angles Theorem', 'AF ≅ DE, so they are parallel', 'All right angles are congruent'], 'You are proving lines parallel, so you need the converse.'],
/* ---- added set ---- */
['angles', 'The angles of a triangle are x°, 2x° and 3x°. Find the largest angle.', ['90°', '30°', '60°', '120°'], '6x = 180 → x = 30, so the angles are 30°, 60° and 90°.'],
['angles', 'An exterior angle of a triangle is 110°, and the two remote interior angles are (3x + 5)° and (2x + 15)°. Find x.', ['18', '22', '14', '30'], '3x + 5 + 2x + 15 = 110 → 5x = 90 → x = 18.'],
['angles', 'One acute angle of a right triangle is 37°. What is the other acute angle?', ['53°', '143°', '63°', '37°'], 'The acute angles of a right triangle are complementary: 90 − 37 = 53.'],
['angles', 'The interior angle at a vertex is 64°. What is the exterior angle at that vertex?', ['116°', '64°', '26°', '296°'], 'The interior and exterior angles at a vertex form a linear pair: 180 − 64 = 116.'],
['angles', 'In △ABC, m∠A = (x + 10)°, m∠B = (2x)° and m∠C = (3x − 10)°. Find m∠C.', ['80°', '30°', '60°', '40°'], '6x = 180 → x = 30. m∠C = 3(30) − 10 = 80°.'],
['angles', 'An exterior angle of a triangle is 95°. Which must be true about the interior angle next to it?', ['It is 85°', 'It is 95°', 'It is 5°', 'It cannot be found'], 'They form a linear pair: 180 − 95 = 85.'],
['angles', 'Can a triangle have angles of 45°, 60° and 85°?', ['No, they add to 190°', 'Yes, all three are acute', 'Yes, they are all less than 90°', 'No, a triangle needs a right angle'], 'The angles must add to exactly 180°.'],
['angles', 'The exterior angle at C is (5x)° and the remote interior angles are 40° and (3x + 6)°. Find the exterior angle.', ['115°', '23°', '75°', '65°'], '5x = 40 + 3x + 6 → 2x = 46 → x = 23. Exterior = 5(23) = 115°.'],
['isosceles', 'The base angles of an isosceles triangle are each 41°. What is the vertex angle?', ['98°', '41°', '139°', '82°'], '180 − 2(41) = 98.'],
['isosceles', 'In isosceles △ABC with AB ≅ AC, m∠B = (2x + 8)° and m∠C = (3x − 12)°. Find m∠A.', ['84°', '48°', '20°', '96°'], 'Base angles are congruent: 2x + 8 = 3x − 12 → x = 20, so each is 48°. m∠A = 180 − 96 = 84°.'],
['isosceles', 'In △XYZ, m∠X = m∠Z = 70°, XY = 4n + 2 and YZ = 6n − 8. Find XY.', ['22', '5', '28', '20'], '∠X ≅ ∠Z, so the sides opposite them match: YZ = XY. 4n + 2 = 6n − 8 → n = 5, XY = 22.'],
['isosceles', 'An equilateral triangle has sides 3x + 1, 5x − 7 and y. Find y.', ['13', '4', '7', '26'], '3x + 1 = 5x − 7 → x = 4. Each side is 13, so y = 13.'],
['isosceles', 'Which statement is always true about an equilateral triangle?', ['It is also isosceles', 'It is a right triangle', 'It has one obtuse angle', 'Its angles are all different'], 'It has at least two congruent sides (in fact, three).'],
['isosceles', 'An isosceles triangle has an angle of 100°. What are the other two angles?', ['40° and 40°', '100° and 40°', '50° and 30°', '80° and 0°'], '100° must be the vertex angle (two 100° angles would be too much), so each base angle is 40°.'],
['isosceles', 'An isosceles triangle has one angle of 50°. Which list shows every possible pair for the other two angles?', ['65° and 65°, or 50° and 80°', '65° and 65° only', '50° and 80° only', '40° and 90°'], 'If 50° is the vertex: (180 − 50)/2 = 65 each. If 50° is a base angle: the other base is 50° and the vertex is 80°.'],
['isosceles', 'The vertex angle of an isosceles triangle is (4x)° and each base angle is (x + 30)°. Find the vertex angle.', ['80°', '20°', '50°', '60°'], '4x + 2(x + 30) = 180 → 6x = 120 → x = 20. Vertex = 80°.'],
['inequality', 'Can 5, 12 and 13 be the sides of a triangle?', ['Yes, because 5 + 12 > 13', 'No, because 5 + 12 < 13', 'No, because 13 is the longest', 'Yes, because 13 − 12 > 5'], '5 + 12 = 17 > 13. (It is a right triangle.)'],
['inequality', 'Two sides of a triangle are 8 and 15. Which could be the third side?', ['10', '7', '23', '25'], 'The third side must be between 15 − 8 = 7 and 15 + 8 = 23, not including 7 or 23.'],
['inequality', 'In △PQR, PQ = 9, QR = 14 and PR = 11. Which angle is largest?', ['∠P', '∠Q', '∠R', 'They are all equal'], 'The largest angle is opposite the longest side QR, which is ∠P.'],
['inequality', 'In △ABC, m∠A = 35° and m∠B = 85°. Which side is shortest?', ['BC', 'AC', 'AB', 'They are all equal'], 'm∠C = 60°. The smallest angle is ∠A, and the side opposite it is BC.'],
['inequality', 'Which set of lengths CAN form a triangle?', ['6, 8, 13', '3, 3, 6', '2, 5, 8', '1, 10, 12'], '6 + 8 = 14 > 13. In the others, the two short sides do not add to more than the longest.'],
['inequality', 'A triangle has sides x, 7 and 10. What is the interval for x?', ['3 < x < 17', '7 < x < 10', '3 ≤ x ≤ 17', '0 < x < 17'], 'Difference < x < sum: 10 − 7 = 3 and 10 + 7 = 17.'],
['inequality', 'The sides of a triangle are x + 2, x + 4 and 2x + 1. Which values of x work?', ['x > ½', 'x > 5', 'x < 5', 'Every x > 0'], '(x + 2) + (x + 4) > 2x + 1 is always true (6 > 1). (x + 2) + (2x + 1) > x + 4 → 2x > 1 → x > ½. (x + 4) + (2x + 1) > x + 2 → x > −1.5. Keep the strictest: x > ½ (all sides are then positive).'],
['congruence', 'Two right triangles have congruent hypotenuses and one pair of congruent legs. Which shortcut proves them congruent?', ['HL', 'SSA', 'AAA', 'SAS'], 'HL is the special right-triangle shortcut.'],
['congruence', 'In △ABC and △DEF, AB ≅ DE, ∠B ≅ ∠E and BC ≅ EF. Which shortcut proves them congruent?', ['SAS', 'SSA', 'ASA', 'AAS'], '∠B is between sides AB and BC: the included angle.'],
['congruence', 'In △ABC and △DEF, ∠A ≅ ∠D, AB ≅ DE and ∠B ≅ ∠E. Which shortcut proves them congruent?', ['ASA', 'AAS', 'SAS', 'SSS'], 'Side AB is between ∠A and ∠B: the included side.'],
['congruence', 'In △ABC and △DEF, ∠A ≅ ∠D, ∠B ≅ ∠E and BC ≅ EF. Which shortcut proves them congruent?', ['AAS', 'ASA', 'SAS', 'SSA'], 'Side BC is not between ∠A and ∠B.'],
['congruence', 'Two segments AB and CD cross at their shared midpoint M. Which shortcut proves △AMC ≅ △BMD?', ['SAS', 'SSS', 'ASA', 'HL'], 'AM ≅ BM and CM ≅ DM (midpoint), and ∠AMC ≅ ∠BMD (vertical angles) is the included angle.'],
['congruence', 'In △ABC and △DEF, AB ≅ DE, BC ≅ EF and ∠A ≅ ∠D. What can you conclude?', ['Not enough information (that is SSA)', 'Congruent by SAS', 'Congruent by SSS', 'Congruent by ASA'], '∠A is not between AB and BC, so this is SSA, which is not a shortcut.'],
['congruence', '△KLM ≅ △RST. Which angle is congruent to ∠M?', ['∠T', '∠S', '∠R', '∠L'], 'Match the letters in order: K → R, L → S, M → T.'],
['proofs', 'In △ABC ≅ △DEF, which statement can be written with the reason CPCTC?', ['AC ≅ DF', 'AB ≅ AB', '△ABC ≅ △DEF', 'AC ≅ EF'], 'CPCTC gives matching parts. A and C match D and F, so AC ≅ DF.'],
['proofs', 'A student writes: "1. AB ≅ CB, AD ≅ CD (Given) 2. ∠ABD ≅ ∠CBD (CPCTC) 3. △ABD ≅ △CBD (SSS)". What is wrong?', ['CPCTC was used before the triangles were proved congruent, and BD ≅ BD is missing', 'SSS should be SAS', 'The Given is wrong', 'Nothing is wrong'], 'Add BD ≅ BD (Reflexive), prove the triangles congruent by SSS, and only then use CPCTC.'],
['proofs', 'Given T is the midpoint of GU. Which statement and reason should come next?', ['GT ≅ UT; Definition of midpoint', 'GT ≅ UT; Segment Addition Postulate', 'GU ≅ GU; Reflexive Property', 'T is between G and U; CPCTC'], 'A midpoint splits the segment into two congruent parts by definition.'],
['proofs', 'Given CD ⊥ AB. Which statement follows by the definition of perpendicular lines?', ['∠ADC and ∠BDC are right angles', '∠ADC ≅ ∠ACD', 'AD ≅ BD', 'CD bisects ∠ACB'], 'Perpendicular lines form right angles.'],
['proofs', 'In #26, ∠PTS ≅ ∠RTS by CPCTC. Why are ∠PTQ and ∠RTQ congruent?', ['They are supplements of congruent angles (Congruent Supplements Theorem)', 'They are vertical angles', 'CPCTC again', 'They are alternate interior angles'], 'Each forms a linear pair with one of the congruent angles, so they are supplements of congruent angles.'],
['proofs', 'To prove △HNJ is isosceles in #23, which two sides must you show are congruent?', ['NH and NJ', 'GH and JK', 'GO and MK', 'HJ and GK'], 'An isosceles triangle has two congruent sides; for △HNJ those are NH and NJ.'],
['proofs', 'What is the last reason in a proof that ends with "△DXC is isosceles"?', ['Definition of isosceles triangle', 'CPCTC', 'Converse of the Base Angles Theorem', 'SSS'], 'After showing two sides are congruent, the definition names the triangle isosceles.']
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

C.flagQ(Q, 'Isosceles △QRS has QR = QS', 'this is review #11 as read from the scan (tick marks on QR and QS, ∠R = 68°). If the marks are on different sides on your sheet, the answer changes.');
C.flagQ(Q, 'In △ABC, m∠B = 102°', 'review #10 as read from the scan (∠B = 102°, ∠C = 39°, AB = 13 cm). Double-check the numbers on your sheet.');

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
    `Add them and set equal to 180: ${lin(a + b + c, p + q + s)} = 180 → x = ${x}. (The angles are ${a * x + p}°, ${b * x + q}° and ${c * x + s}°.)`];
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
  icon: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M32 8L56 54H8Z"/><path d="M17 30l6 3M41 33l6-3"/><path d="M14 46a8 8 0 0 1 6 8M50 46a8 8 0 0 0-6 8"/></g></svg>',
  id: 'triangles', num: '4', group: 'Unit 4', color: '#be123c', title: 'Triangles & congruence', date: '2026-11-20',
  summary: 'Triangle angle sum and exterior angles, isosceles and equilateral triangles, the triangle inequality, SSS/SAS/ASA/AAS/HL and CPCTC proofs.',
  goals: ['Find missing angles with the angle sum and the Exterior Angle Theorem, and check quadratic answers', 'Use the Base Angles Theorem and its converse in isosceles and equilateral triangles', 'Decide if three lengths make a triangle and find the range of a third side', 'Choose SSS, SAS, ASA, AAS or HL, and spot the reflexive side or vertical angles', 'Finish a proof with CPCTC and the right definition or converse'],
  topics: { angles: 'Triangle angles', isosceles: 'Isosceles & equilateral', inequality: 'Triangle inequality', congruence: 'Congruence shortcuts', proofs: 'Congruence proofs & CPCTC' },
  flags: [
    '<b>Review #11:</b> the app reads the tick marks as QR ≅ QS. If they are on other sides on your sheet, rework it with the Base Angles Theorem.',
    '<b>Review #1–#4 and #8</b> (angle chases with letters p, q, r, x, y) are not copied exactly because the scanned diagrams were hard to read. The app has the same kinds of problems; check those answers against your sheet.',
    '<b>Review #22, #24 and #25</b> proofs: #22 is in the app as a question about its last steps; #24 and #25 are not included (their diagrams were unclear). Practice them from the paper.',
    '<b>Shortcut names:</b> some teachers call AAS "SAA". It is the same shortcut.'],
  lessons: LESSONS, teach: TEACH, cards: CARDS, questions: Q, gens: GENS.concat(C.proofGens(PROOFS, 'proofs')), proofs: PROOFS,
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
