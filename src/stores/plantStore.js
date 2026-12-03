import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import { Plant } from '@/models/Plant.js'
import {
  DEFAULT_TIER_ID,
  SOLUTION_TIERS,
  getTierById,
  isValidTierId,
} from '@/models/solutionTiers.js'
import { mockPlants } from '@/data/mockPlants.js'
import { ThresholdEvaluator } from '@/services/ThresholdEvaluator.js'
import { SimulationEngine } from '@/services/SimulationEngine.js'

/**
 * Zentraler Store für Pflanzen, aktiven Lösungsansatz, Benachrichtigungen & Simulationsstatus.
 *
 * Regeln (siehe docs/ARCHITECTURE.md):
 *  - Der Store HÄLT Zustand und DELEGIERT Fachlogik an services/ – er rechnet selbst nichts.
 *  - Zustand wird nur über Actions verändert, nie direkt aus Komponenten.
 *  - Pflanzen werden immutabel ersetzt (Plant#withUpdates), nicht in-place mutiert.
 *
 * Service-Instanzen liegen bewusst AUSSERHALB des reaktiven States
 * (sie sind kein Zustand, sondern Werkzeuge).
 */
const evaluator = new ThresholdEvaluator()
const engine = new SimulationEngine()

export const usePlantStore = defineStore('plants', () => {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  /** @type {import('vue').Ref<Plant[]>} */
  const plants = ref([])

  /** ID des aktiven Lösungsansatzes (siehe models/solutionTiers.js). */
  const activeTierId = ref(DEFAULT_TIER_ID)

  /**
   * Aktive Benachrichtigungen (Pflegebedarf, Batterie).
   * Wird ab Sprint 2 über PG1-61 / PG1-65 befüllt – aktuell bewusst leer.
   * @type {import('vue').Ref<import('@/services/ThresholdEvaluator.js').PlantNotification[]>}
   */
  const notifications = ref([])

  /** Simulationsstatus für die UI. */
  const simulation = ref({
    tick: 0,
    lastTickAt: null,
  })

  const isLoaded = ref(false)

  // ---------------------------------------------------------------------------
  // Getters
  // ---------------------------------------------------------------------------

  const plantCount = computed(() => plants.value.length)

  const plantsWithSensor = computed(() => plants.value.filter((plant) => plant.hasSensor))

  const activeTier = computed(() => getTierById(activeTierId.value))

  /** Alle verfügbaren Lösungsansätze (read-only, für Auswahl-UIs). */
  const tiers = SOLUTION_TIERS

  /**
   * Bewertung je Pflanze, nach plantId indiziert.
   * Liefert aktuell überall STATUS.NEUTRAL, bis PG1-61/PG1-65 umgesetzt sind.
   * @type {import('vue').ComputedRef<Record<string, import('@/services/ThresholdEvaluator.js').PlantEvaluation>>}
   */
  const evaluations = computed(() =>
    Object.fromEntries(plants.value.map((plant) => [plant.id, evaluator.evaluatePlant(plant)])),
  )

  /**
   * @param {string} id
   * @returns {Plant|undefined}
   */
  function getPlantById(id) {
    return plants.value.find((plant) => plant.id === id)
  }

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  /** Lädt die Mock-Pflanzen (idempotent – mehrfaches Aufrufen lädt neu). */
  function loadMockPlants() {
    const loaded = mockPlants.map((data) => Plant.fromJSON(data))

    loaded.forEach((plant) => {
      const { valid, errors } = plant.validate()
      if (!valid) console.warn(`[plantStore] Ungültige Mock-Pflanze "${plant.id}":`, errors)
    })

    plants.value = loaded
    isLoaded.value = true
  }

  /**
   * @param {string} tierId Einer der Werte aus TIER_IDS
   */
  function setActiveTier(tierId) {
    if (!isValidTierId(tierId)) {
      console.warn(`[plantStore] Unbekannter Lösungsansatz "${tierId}" – ignoriert.`)
      return
    }
    activeTierId.value = tierId
  }

  /**
   * Ersetzt eine Pflanze immutabel durch eine aktualisierte Kopie.
   * @param {string} id
   * @param {Partial<import('@/models/Plant.js').PlantData>} patch
   */
  function updatePlant(id, patch) {
    plants.value = plants.value.map((plant) => (plant.id === id ? plant.withUpdates(patch) : plant))
  }

  /**
   * Führt einen einzelnen Simulationsschritt aus und übernimmt das Ergebnis.
   * Die eigentliche Berechnung passiert in SimulationEngine (Hooks für PG1-57).
   */
  function runSimulationTick() {
    plants.value = engine.tick(plants.value, activeTier.value)
    simulation.value = { tick: engine.tickCount, lastTickAt: new Date().toISOString() }
    // TODO(PG1-61, PG1-65): Nach dem Tick evaluator.buildNotifications() je Pflanze
    //   aufrufen und neue Einträge über addNotification() übernehmen.
  }

  /**
   * Fügt eine Benachrichtigung hinzu. Die Entscheidung, OB eine Notification entsteht,
   * trifft der ThresholdEvaluator – nicht der Store.
   * @param {import('@/services/ThresholdEvaluator.js').PlantNotification} notification
   */
  function addNotification(notification) {
    notifications.value = [...notifications.value, notification]
  }

  /** @param {string} notificationId */
  function dismissNotification(notificationId) {
    notifications.value = notifications.value.filter((n) => n.id !== notificationId)
  }

  function clearNotifications() {
    notifications.value = []
  }

  return {
    // state
    plants,
    activeTierId,
    notifications,
    simulation,
    isLoaded,
    // getters
    plantCount,
    plantsWithSensor,
    activeTier,
    tiers,
    evaluations,
    getPlantById,
    // actions
    loadMockPlants,
    setActiveTier,
    updatePlant,
    runSimulationTick,
    addNotification,
    dismissNotification,
    clearNotifications,
  }
})
