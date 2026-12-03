import { STATUS, worstStatus } from '@/models/status.js'

/**
 * Service zur Grenzwertprüfung (Bodenfeuchte & Batterie).
 *
 * Architektur-Rolle:
 *  - Reine Fachlogik, 100 % frameworkfrei → per Unit-Test prüfbar.
 *  - Bekommt eine Plant-Instanz und liefert einen Status aus STATUS zurück.
 *  - Erzeugt (später) Notification-Objekte, die der Store nur noch ablegt.
 *
 * ┌───────────────────────────────────────────────────────────────────────┐
 * │ SPRINT-2-HOOKS (bewusst NICHT implementiert):                          │
 * │  • evaluateMoisture()   → PG1-61 Pflegebedarfswarnung                  │
 * │  • evaluateBattery()    → PG1-65 Batteriewarnung                       │
 * │  • buildNotifications() → PG1-61 / PG1-65                              │
 * │ Bis dahin liefern die Hooks STATUS.NEUTRAL bzw. [] – die UI funktioniert │
 * │ damit bereits, zeigt aber „Keine Bewertung“.                           │
 * └───────────────────────────────────────────────────────────────────────┘
 */

/**
 * Standard-Grenzwerte. Artspezifische Feuchtegrenzen kommen aus `plant.moistureRange`,
 * die Werte hier sind globale Einstellungen (z. B. Batterie, Toleranzen).
 */
export const DEFAULT_THRESHOLD_CONFIG = Object.freeze({
  battery: Object.freeze({
    /** Unter diesem Wert (in %) → WARNING */
    warningBelow: 20,
    /** Unter diesem Wert (in %) → CRITICAL */
    criticalBelow: 10,
  }),
  moisture: Object.freeze({
    /**
     * Prozentpunkte unter `moistureRange.min`, ab denen der Zustand als CRITICAL gilt.
     * (Zwischen min und min - criticalMargin → WARNING.)
     */
    criticalMargin: 10,
  }),
})

/**
 * @typedef {Object} PlantEvaluation
 * @property {string} plantId
 * @property {string} moisture  Status aus STATUS
 * @property {string} battery   Status aus STATUS
 * @property {string} overall   Dringendster Status aus moisture & battery
 */

/**
 * @typedef {Object} PlantNotification
 * @property {string} id
 * @property {string} plantId
 * @property {'moisture'|'battery'} type
 * @property {string} severity  STATUS.WARNING | STATUS.CRITICAL
 * @property {string} message
 * @property {string} createdAt ISO-8601
 */

export class ThresholdEvaluator {
  /**
   * @param {typeof DEFAULT_THRESHOLD_CONFIG} [config]
   */
  constructor(config = DEFAULT_THRESHOLD_CONFIG) {
    this.config = config
  }

  /**
   * Bewertet die Bodenfeuchte einer Pflanze gegen ihren artspezifischen Soll-Bereich.
   *
   * TODO(PG1-61): Implementieren.
   *   Vorschlag: moisture >= range.min → OK; zwischen (min - criticalMargin) und min → WARNING;
   *   darunter → CRITICAL. Pflanzen ohne Sensor (plant.hasSensor === false) → NEUTRAL.
   *   Ggf. auch „zu nass“ (über range.max) berücksichtigen – fachlich im Team klären.
   *
   * @param {import('@/models/Plant.js').Plant} _plant
   * @returns {string} Status aus STATUS
   */
  evaluateMoisture(_plant) {
    return STATUS.NEUTRAL
  }

  /**
   * Bewertet den Akkustand des Sensors einer Pflanze.
   *
   * TODO(PG1-65): Implementieren anhand von this.config.battery.
   *   Pflanzen ohne Sensor → NEUTRAL.
   *
   * @param {import('@/models/Plant.js').Plant} _plant
   * @returns {string} Status aus STATUS
   */
  evaluateBattery(_plant) {
    return STATUS.NEUTRAL
  }

  /**
   * Gesamtbewertung einer Pflanze. Bereits fertig verdrahtet – profitiert automatisch,
   * sobald evaluateMoisture()/evaluateBattery() implementiert sind.
   *
   * @param {import('@/models/Plant.js').Plant} plant
   * @returns {PlantEvaluation}
   */
  evaluatePlant(plant) {
    const moisture = this.evaluateMoisture(plant)
    const battery = this.evaluateBattery(plant)
    return {
      plantId: plant.id,
      moisture,
      battery,
      overall: worstStatus([moisture, battery]),
    }
  }

  /**
   * Erzeugt aus einer Bewertung die passenden Benachrichtigungen.
   *
   * TODO(PG1-61, PG1-65): Implementieren.
   *   Für jeden Teilstatus WARNING/CRITICAL eine PlantNotification erzeugen.
   *   Duplikate (gleiche Pflanze + gleicher Typ bereits aktiv) vermeiden – dafür
   *   kann die Liste bestehender Notifications übergeben werden.
   *
   * @param {import('@/models/Plant.js').Plant} _plant
   * @param {PlantEvaluation} _evaluation
   * @param {PlantNotification[]} [_existing]
   * @returns {PlantNotification[]}
   */
  buildNotifications(_plant, _evaluation, _existing = []) {
    return []
  }
}
