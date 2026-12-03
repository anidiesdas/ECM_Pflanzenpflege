/**
 * Initiale Mock-Pflanzen für das ECM-Büro (120 m², 9 Arbeitsplätze).
 *
 * - Reine Rohdaten (PlantData), KEINE Plant-Instanzen → der Store wandelt sie via
 *   Plant.fromJSON() um. So bleiben die Daten auch als JSON exportierbar.
 * - Werte sind bewusst gemischt (gut versorgt / grenzwertig / trocken, Akku voll / schwach),
 *   damit Sprint-2-Features (PG1-61, PG1-65) sofort sinnvolle Testfälle haben.
 * - Soll-Feuchtebereiche orientieren sich grob an gängigen Pflegeempfehlungen
 *   (Sukkulenten trocken, Einblatt feucht) und sind bei Bedarf fachlich zu verfeinern.
 *
 * @type {ReadonlyArray<import('@/models/Plant.js').PlantData>}
 */
export const mockPlants = Object.freeze([
  {
    id: 'plant-01',
    name: 'Bogenhanf',
    botanicalName: 'Sansevieria trifasciata',
    location: { room: 'Empfang', spot: 'Neben dem Empfangstresen' },
    moisture: 22,
    battery: 88,
    moistureRange: { min: 15, max: 40 },
    sensorId: 'sensor-01',
    lastWateredAt: '2026-11-20T09:00:00.000Z',
    notes: 'Sehr genügsam – Staunässe unbedingt vermeiden.',
  },
  {
    id: 'plant-02',
    name: 'Einblatt',
    botanicalName: 'Spathiphyllum wallisii',
    location: { room: 'Besprechungsraum', spot: 'Fensterbank' },
    moisture: 34,
    battery: 64,
    moistureRange: { min: 45, max: 75 },
    sensorId: 'sensor-02',
    lastWateredAt: '2026-11-26T08:30:00.000Z',
    notes: 'Mag gleichmäßig feuchte Erde, lässt bei Trockenheit die Blätter hängen.',
  },
  {
    id: 'plant-03',
    name: 'Glücksfeder',
    botanicalName: 'Zamioculcas zamiifolia',
    location: { room: 'Open Space', spot: 'Arbeitsplatz 3' },
    moisture: 28,
    battery: 15,
    moistureRange: { min: 15, max: 40 },
    sensorId: 'sensor-03',
    lastWateredAt: '2026-11-18T10:15:00.000Z',
    notes: 'Speichert Wasser in den Rhizomen – eher zu trocken als zu nass halten.',
  },
  {
    id: 'plant-04',
    name: 'Monstera',
    botanicalName: 'Monstera deliciosa',
    location: { room: 'Open Space', spot: 'Ecke zwischen Arbeitsplatz 6 und 7' },
    moisture: 52,
    battery: 92,
    moistureRange: { min: 40, max: 65 },
    sensorId: 'sensor-04',
    lastWateredAt: '2026-11-29T09:00:00.000Z',
    notes: 'Hell, aber ohne direkte Mittagssonne.',
  },
  {
    id: 'plant-05',
    name: 'Efeutute',
    botanicalName: 'Epipremnum aureum',
    location: { room: 'Teeküche', spot: 'Hängeampel über der Sitzecke' },
    moisture: 41,
    battery: 7,
    moistureRange: { min: 35, max: 60 },
    sensorId: 'sensor-05',
    lastWateredAt: '2026-11-27T12:00:00.000Z',
    notes: 'Robust, verträgt auch schattigere Standorte.',
  },
  {
    id: 'plant-06',
    name: 'Birkenfeige',
    botanicalName: 'Ficus benjamina',
    location: { room: 'Büro Geschäftsführung', spot: 'Am Fenster' },
    moisture: 47,
    battery: 55,
    moistureRange: { min: 40, max: 60 },
    sensorId: null,
    lastWateredAt: '2026-11-28T07:45:00.000Z',
    notes: 'Noch ohne Sensor – reagiert empfindlich auf Standortwechsel und Zugluft.',
  },
])
