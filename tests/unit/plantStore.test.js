import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { usePlantStore } from '@/stores/plantStore.js'
import { mockPlants } from '@/data/mockPlants.js'
import { Plant } from '@/models/Plant.js'
import { TIER_IDS } from '@/models/solutionTiers.js'

describe('plantStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('startet leer und lädt Mock-Pflanzen als Plant-Instanzen', () => {
    const store = usePlantStore()
    expect(store.plantCount).toBe(0)

    store.loadMockPlants()

    expect(store.isLoaded).toBe(true)
    expect(store.plantCount).toBe(mockPlants.length)
    expect(store.plants.every((p) => p instanceof Plant)).toBe(true)
  })

  it('Notifications sind initial leer und lassen sich verwalten', () => {
    const store = usePlantStore()
    expect(store.notifications).toEqual([])

    store.addNotification({ id: 'n1', plantId: 'plant-01', type: 'battery' })
    expect(store.notifications).toHaveLength(1)

    store.dismissNotification('n1')
    expect(store.notifications).toHaveLength(0)
  })

  it('setActiveTier() akzeptiert nur gültige IDs', () => {
    const store = usePlantStore()
    store.setActiveTier(TIER_IDS.AUTOMATED)
    expect(store.activeTier.id).toBe(TIER_IDS.AUTOMATED)

    store.setActiveTier('gibt-es-nicht')
    expect(store.activeTierId).toBe(TIER_IDS.AUTOMATED)
  })

  it('updatePlant() ersetzt die Pflanze immutabel', () => {
    const store = usePlantStore()
    store.loadMockPlants()
    const before = store.getPlantById('plant-01')

    store.updatePlant('plant-01', { moisture: 5 })

    expect(store.getPlantById('plant-01').moisture).toBe(5)
    expect(before.moisture).not.toBe(5)
  })

  it('liefert für jede Pflanze eine Bewertung', () => {
    const store = usePlantStore()
    store.loadMockPlants()
    expect(Object.keys(store.evaluations)).toHaveLength(store.plantCount)
  })

  it('runSimulationTick() aktualisiert den Simulationsstatus', () => {
    const store = usePlantStore()
    store.loadMockPlants()
    store.runSimulationTick()
    expect(store.simulation.tick).toBe(1)
    expect(store.simulation.lastTickAt).not.toBeNull()
  })
})
