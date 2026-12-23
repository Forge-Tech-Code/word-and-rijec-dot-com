// The client's own prices, in EUR. The Rates section and
// public/cjenik/cjenik.xml both have to agree with this list; the tests
// compare them. See CLAUDE.md → Price list before changing a price.
//
// `base` is the price on 2026-09-10 or, with a `baseDate`, on the day a newer
// service was first offered. It never changes. `naziv` is the service's name in
// the XML file, which is in Croatian on both pages. Writing & copy is quoted
// per project, so it has no price to list.
export const priceList = [
  { id: 'tutoringSingle', price: 15, base: 15, naziv: 'Instrukcije iz engleskog ili hrvatskog – pojedinačni sat' },
  { id: 'tutoringFive', price: 70, base: 70, naziv: 'Instrukcije iz engleskog ili hrvatskog – paket od 5 sati' },
  { id: 'tutoringTen', price: 135, base: 135, naziv: 'Instrukcije iz engleskog ili hrvatskog – paket od 10 sati' },
  { id: 'lessonSingle', price: 30, base: 30, naziv: 'Individualni satovi engleskog ili hrvatskog – pojedinačni sat' },
  { id: 'lessonFive', price: 140, base: 140, naziv: 'Individualni satovi engleskog ili hrvatskog – paket od 5 sati' },
  { id: 'lessonTen', price: 270, base: 270, naziv: 'Individualni satovi engleskog ili hrvatskog – paket od 10 sati' },
  { id: 'groupTwo', price: 20, base: 20, baseDate: '2026-10-08', naziv: 'Grupni satovi engleskog ili hrvatskog – 2 osobe (po satu)' },
  { id: 'groupThreePlus', price: 15, base: 15, baseDate: '2026-10-08', naziv: 'Grupni satovi engleskog ili hrvatskog – 3 ili više osoba (po satu)' },
  { id: 'editing', price: 7, base: 7, baseDate: '2026-10-08', naziv: 'Uređivanje i lektura – početna cijena (po kartici)' },
]

/** The same entries by id: `prices.editing.price`. */
export const prices = Object.fromEntries(priceList.map((p) => [p.id, p]))
