/* GeoH course settings.
   - Each unit file lives in units/ and is listed in unitFiles (load order does not matter; units sort by date).
   - A unit belongs to the semester whose start..cutoff range contains its `date`. Anything dated after the
     fall cutoff rolls into spring automatically. Each semester final pulls from every unit in that semester.
   - Unit dates are approximate and only used for ordering and the semester cutoff. */
window.GEOH = {
  course: 'GeoH',
  semesters: [
    { id: 's1', name: 'Fall semester', short: 'Fall', start: '2026-08-01', cutoff: '2026-12-11', final: '2026-12-16' },
    { id: 's2', name: 'Spring semester', short: 'Spring', start: '2026-12-12', cutoff: '2027-05-21', final: '2027-05-26' }
  ],
  unitFiles: ['basics.js', 'parallel.js', 'transform.js', 'triangles.js'],
  units: []
};
