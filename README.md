# GeoH

Honors Geometry study app, built on the same engine as BioH. It is a static site with no build step, deployed on Vercel.

## Course layout (fall semester)
| # | Unit | File |
|---|------|------|
| 1 | Tools of geometry, logic & sequences | `units/basics.js` |
| 2 | Angle relationships & parallel lines | `units/parallel.js` |
| 3 | Transformations | `units/transform.js` |
| 4 | Triangles & congruence | `units/triangles.js` |

Content follows the class Unit 1–4 review guides used for the December final.

## Files
- `index.html`: page shell and styles.
- `core.js`: pure logic (routing, semesters, exam picking and scoring, practice shuffle bag, storage, content validation).
- `fig.js`: SVG figure helpers (transversals, coordinate grids, triangles, rays, segments).
- `app.js`: renders the views.
- `course.js`: semesters, cutoffs, and the list of unit files.
- `units/*.js`: one file per unit with lessons, flashcards, hand-written questions, question makers (`gens`) and a lab.

## Questions
- **Hand-written:** `[topic, prompt, [correct, wrong, wrong, wrong], explanation, optionalFigureSvg]`. Options are shuffled when shown.
- **Question makers:** `gens: [[topic, rng => [prompt, options, explanation, optionalFigureSvg]], ...]`. Each builds a new version every time it is asked.
- **Unit tests and the final:** each attempt includes one fresh question from every maker.

## Tests
`node --test tests/*.test.js`
