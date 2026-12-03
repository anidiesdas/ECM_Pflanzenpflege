/**
 * Service-Klasse für die Zeit- und Wertesimulation.
 *
 * Architektur-Rolle:
 *  - Reine Fachlogik, 100 % frameworkfrei (kein Vue, kein Pinia).
 *  - Arbeitet nach dem Prinzip „Pflanzen rein → neue Pflanzen raus“ (pure function per Tick).
 *    Der Store entscheidet, wann ein Tick passiert, und übernimmt das Ergebnis.
 *  - Abhängig vom aktiven Lösungsansatz (SolutionTier) verhalten sich die Schritte anders,
 *    z. B. automatische Bewässerung nur im Tier „automated“.
 *
 * ┌───────────────────────────────────────────────────────────────────────┐
 * │ SPRINT-2-HOOKS (bewusst NICHT implementiert):                          │
 * │  • simulateMoistureStep() → PG1-57 Bodenfeuchte-Simulation             │
 * │  • simulateBatteryStep()  → PG1-65 (Akku-Entladung als Datenquelle)    │
 * │  • start() / stop()       → PG1-57 Simulations-Steuerung (Timer)       │
 * └───────────────────────────────────────────────────────────────────────┘
 */

export const DEFAULT_SIMULATION_CONFIG = Object.freeze({
  /** Reales Intervall zwischen zwei Ticks in Millisekunden. */
  tickIntervalMs: 1000,
  /** Wie viele simulierte Minuten ein Tick repräsentiert (Zeitraffer). */
  simulatedMinutesPerTick: 60,
})

/**
 * @typedef {Object} SimulationContext
 * @property {import('@/models/solutionTiers.js').SolutionTier} tier Aktiver Lösungsansatz
 * @property {number} tick                Laufende Tick-Nummer (beginnend bei 1)
 * @property {number} simulatedMinutes    Simulierte Minuten pro Tick
 */

/**
 * @callback TickListener
 * @param {import('@/models/Plant.js').Plant[]} plants Neue Pflanzenliste nach dem Tick
 * @param {SimulationContext} context
 * @returns {void}
 */

export class SimulationEngine {
  /**
   * @param {Partial<typeof DEFAULT_SIMULATION_CONFIG>} [config]
   */
  constructor(config = {}) {
    this.config = { ...DEFAULT_SIMULATION_CONFIG, ...config }
    this.tickCount = 0
    /** @type {Set<TickListener>} */
    this.listeners = new Set()
  }

  // ---------------------------------------------------------------------------
  // Beobachter-Mechanismus (Infrastruktur – fertig)
  // ---------------------------------------------------------------------------

  /**
   * Registriert einen Listener, der nach jedem Tick aufgerufen wird.
   * @param {TickListener} listener
   * @returns {() => void} Funktion zum Abmelden
   */
  onTick(listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  // ---------------------------------------------------------------------------
  // Tick-Pipeline (Infrastruktur – fertig, ruft die TODO-Hooks auf)
  // ---------------------------------------------------------------------------

  /**
   * Führt genau EINEN Simulationsschritt aus und benachrichtigt alle Listener.
   * Verändert die übergebenen Pflanzen NICHT, sondern liefert eine neue Liste.
   *
   * @param {import('@/models/Plant.js').Plant[]} plants
   * @param {import('@/models/solutionTiers.js').SolutionTier} tier
   * @returns {import('@/models/Plant.js').Plant[]}
   */
  tick(plants, tier) {
    this.tickCount += 1
    /** @type {SimulationContext} */
    const context = {
      tier,
      tick: this.tickCount,
      simulatedMinutes: this.config.simulatedMinutesPerTick,
    }

    const nextPlants = plants.map((plant) =>
      this.simulateBatteryStep(this.simulateMoistureStep(plant, context), context),
    )

    this.listeners.forEach((listener) => listener(nextPlants, context))
    return nextPlants
  }

  /** Setzt den Tick-Zähler zurück (z. B. beim Wechsel des Lösungsansatzes). */
  reset() {
    this.tickCount = 0
  }

  // ---------------------------------------------------------------------------
  // SPRINT-2-HOOKS
  // ---------------------------------------------------------------------------

  /**
   * Berechnet die neue Bodenfeuchte einer Pflanze für einen Tick.
   *
   * TODO(PG1-57): Implementieren.
   *   Ideen: Verdunstung pro simulierter Stunde (ggf. artabhängig), leichtes Rauschen,
   *   Clamping über Plant (geschieht automatisch im Konstruktor),
   *   bei context.tier.capabilities.autoIrrigation automatisch nachwässern.
   *   Rückgabe immer als NEUE Instanz: `return plant.withUpdates({ moisture: … })`.
   *
   * @param {import('@/models/Plant.js').Plant} plant
   * @param {SimulationContext} _context
   * @returns {import('@/models/Plant.js').Plant}
   */
  simulateMoistureStep(plant, _context) {
    return plant
  }

  /**
   * Berechnet den neuen Akkustand des Sensors für einen Tick.
   *
   * TODO(PG1-65): Optional implementieren (z. B. lineare Entladung pro simulierter Stunde),
   *   damit die Batteriewarnung im Live-Betrieb auslösen kann.
   *
   * @param {import('@/models/Plant.js').Plant} plant
   * @param {SimulationContext} _context
   * @returns {import('@/models/Plant.js').Plant}
   */
  simulateBatteryStep(plant, _context) {
    return plant
  }

  /**
   * Startet die zeitgesteuerte Simulation.
   *
   * TODO(PG1-57): Implementieren (z. B. setInterval mit this.config.tickIntervalMs,
   *   das `getState()` aufruft und das Ergebnis über tick() verarbeitet).
   *   Den Interval-Handle in einer Instanzvariable halten, damit stop() ihn beenden kann.
   *
   * @param {() => { plants: import('@/models/Plant.js').Plant[], tier: import('@/models/solutionTiers.js').SolutionTier }} _getState
   */
  start(_getState) {
    console.warn('[SimulationEngine] start() ist noch nicht implementiert (PG1-57).')
  }

  /**
   * Stoppt die zeitgesteuerte Simulation.
   * TODO(PG1-57): Implementieren.
   */
  stop() {}

  /**
   * @returns {boolean} Läuft die Simulation gerade?
   * TODO(PG1-57): An den echten Timer-Zustand koppeln.
   */
  get isRunning() {
    return false
  }
}
