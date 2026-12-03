import { describe, expect, it } from 'vitest'
import { Plant, clampPercent } from '@/models/Plant.js'
import { mockPlants } from '@/data/mockPlants.js'

const base = {
  id: 'p1',
  name: 'Testpflanze',
  location: { room: 'Open Space', spot: 'AP 1' },
  moisture: 50,
  battery: 80,
  moistureRange: { min: 30, max: 60 },
  sensorId: 's1',
}

describe('clampPercent', () => {
  it('begrenzt Werte auf 0–100', () => {
    expect(clampPercent(-5)).toBe(0)
    expect(clampPercent(150)).toBe(100)
    expect(clampPercent(42)).toBe(42)
    expect(clampPercent('abc')).toBe(0)
  })
})

describe('Plant', () => {
  it('normalisiert Prozentwerte beim Erzeugen', () => {
    const plant = new Plant({ ...base, moisture: 140, battery: -3 })
    expect(plant.moisture).toBe(100)
    expect(plant.battery).toBe(0)
  })

  it('withUpdates() liefert eine neue Instanz und lässt das Original unverändert', () => {
    const plant = new Plant(base)
    const updated = plant.withUpdates({ moisture: 10, location: { spot: 'AP 2' } })

    expect(updated).not.toBe(plant)
    expect(updated).toBeInstanceOf(Plant)
    expect(updated.moisture).toBe(10)
    expect(updated.location).toEqual({ room: 'Open Space', spot: 'AP 2' })
    expect(plant.moisture).toBe(50)
  })

  it('toJSON() / fromJSON() sind verlustfrei', () => {
    const plant = new Plant(base)
    expect(Plant.fromJSON(plant.toJSON()).toJSON()).toEqual(plant.toJSON())
  })

  it('validate() meldet fachliche Fehler', () => {
    const plant = new Plant({ ...base, name: ' ', moistureRange: { min: 70, max: 40 } })
    const { valid, errors } = plant.validate()
    expect(valid).toBe(false)
    expect(errors).toHaveLength(2)
  })

  it('hasSensor & locationLabel', () => {
    expect(new Plant(base).hasSensor).toBe(true)
    expect(new Plant({ ...base, sensorId: null }).hasSensor).toBe(false)
    expect(new Plant(base).locationLabel).toBe('Open Space · AP 1')
  })

  it('alle Mock-Pflanzen sind gültig und haben eindeutige IDs', () => {
    const plants = mockPlants.map((d) => Plant.fromJSON(d))
    plants.forEach((p) => expect(p.validate()).toEqual({ valid: true, errors: [] }))
    expect(new Set(plants.map((p) => p.id)).size).toBe(plants.length)
  })
})
