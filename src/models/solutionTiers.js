/**
 * Datenmodell der 3 Lösungsansätze für das ECM-Büro.
 *
 * Grundlage für:
 *  - die Simulation (welche Fähigkeiten hat das System im aktiven Tier?)
 *  - den späteren Vergleich der Ansätze (PG1-73, Sprint 3) → hier NUR Daten, keine View.
 *
 * ⚠️ Alle Kosten-/Aufwandswerte sind PLATZHALTER-SCHÄTZUNGEN für die Architektur.
 *    Sie müssen im Rahmen von PG1-73 recherchiert und mit Quellen belegt werden.
 */

/** Jährlicher Budgetrahmen der ECM GmbH (in EUR). */
export const ANNUAL_BUDGET_EUR = 15000

/** Eckdaten des Büros – zentral, damit sie nicht in mehreren Views dupliziert werden. */
export const OFFICE_PROFILE = Object.freeze({
  company: 'ECM GmbH',
  areaSqm: 120,
  workstations: 9,
})

/**
 * @readonly
 * @enum {string}
 */
export const TIER_IDS = Object.freeze({
  BASIC: 'basic',
  MEDIUM: 'medium',
  AUTOMATED: 'automated',
})

/**
 * @typedef {Object} TierCapabilities
 * @property {boolean} moistureSensors   Bodenfeuchte wird per Sensor gemessen
 * @property {boolean} batteryMonitoring Akkustand der Sensoren wird überwacht
 * @property {boolean} notifications     System erzeugt Pflegebedarfs-/Batteriewarnungen
 * @property {boolean} autoIrrigation    Bewässerung erfolgt automatisch
 */

/**
 * @typedef {Object} TierCosts
 * @property {number} oneTimeEur  Einmalige Anschaffung (Hardware, Installation)
 * @property {number} yearlyEur   Laufende Kosten pro Jahr (Lizenzen, Wartung, Strom, Batterien)
 */

/**
 * @typedef {Object} SolutionTier
 * @property {string} id                     Einer der Werte aus TIER_IDS
 * @property {string} name
 * @property {string} shortDescription
 * @property {string[]} components           Hardware/Software-Bestandteile
 * @property {TierCapabilities} capabilities
 * @property {TierCosts} costs
 * @property {number} effortHoursPerWeek     Geschätzter manueller Pflegeaufwand
 */

/** @type {ReadonlyArray<Readonly<SolutionTier>>} */
export const SOLUTION_TIERS = Object.freeze([
  Object.freeze({
    id: TIER_IDS.BASIC,
    name: 'Basis',
    shortDescription:
      'Manuelle Pflege nach Gießplan. Feuchte wird per einfachem Steckmessgerät abgelesen.',
    components: ['Analoge Feuchtemesser', 'Gießplan (geteilter Kalender)'],
    capabilities: Object.freeze({
      moistureSensors: false,
      batteryMonitoring: false,
      notifications: false,
      autoIrrigation: false,
    }),
    costs: Object.freeze({ oneTimeEur: 150, yearlyEur: 0 }),
    effortHoursPerWeek: 2,
  }),
  Object.freeze({
    id: TIER_IDS.MEDIUM,
    name: 'Mittel',
    shortDescription:
      'Funk-Sensoren je Pflanze melden Feuchte & Akkustand an Home Assistant. Gießen bleibt manuell.',
    components: ['Bodenfeuchte-Sensoren (Zigbee)', 'Home-Assistant-Zentrale', 'Dashboard'],
    capabilities: Object.freeze({
      moistureSensors: true,
      batteryMonitoring: true,
      notifications: true,
      autoIrrigation: false,
    }),
    costs: Object.freeze({ oneTimeEur: 900, yearlyEur: 150 }),
    effortHoursPerWeek: 1,
  }),
  Object.freeze({
    id: TIER_IDS.AUTOMATED,
    name: 'Vollautomatisiert',
    shortDescription:
      'Sensoren steuern Pumpen/Ventile, die bei Unterschreitung automatisch bewässern.',
    components: [
      'Bodenfeuchte-Sensoren (Zigbee)',
      'Home-Assistant-Zentrale',
      'Bewässerungspumpen & Wassertanks',
      'Dashboard',
    ],
    capabilities: Object.freeze({
      moistureSensors: true,
      batteryMonitoring: true,
      notifications: true,
      autoIrrigation: true,
    }),
    costs: Object.freeze({ oneTimeEur: 2500, yearlyEur: 400 }),
    effortHoursPerWeek: 0.25,
  }),
])

export const DEFAULT_TIER_ID = TIER_IDS.MEDIUM

/**
 * @param {string} id
 * @returns {Readonly<SolutionTier>|undefined}
 */
export function getTierById(id) {
  return SOLUTION_TIERS.find((tier) => tier.id === id)
}

/**
 * @param {string} id
 * @returns {boolean}
 */
export function isValidTierId(id) {
  return SOLUTION_TIERS.some((tier) => tier.id === id)
}
