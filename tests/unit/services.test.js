import { describe, expect, it, vi } from 'vitest'
import { Plant } from '@/models/Plant.js'
import { STATUS, worstStatus } from '@/models/status.js'
import { getTierById, TIER_IDS } from '@/models/solutionTiers.js'
import { ThresholdEvaluator } from '@/services/ThresholdEvaluator.js'
import { SimulationEngine } from '@/services/SimulationEngine.js'

const plant = new Plant({
  id: 'p1',
  name: 'Test',
  location: { room: 'Empfang' },
  moisture: 50,
  battery: 50,
  moistureRange: { min: 30, max: 60 },
  sensorId: 's1',
})

describe('worstStatus', () => {
  it('liefert den dringendsten Status', () => {
    expect(worstStatus([STATUS.OK, STATUS.CRITICAL, STATUS.WARNING])).toBe(STATUS.CRITICAL)
    expect(worstStatus([STATUS.NEUTRAL, STATUS.OK])).toBe(STATUS.OK)
    expect(worstStatus([])).toBe(STATUS.NEUTRAL)
    expect(worstStatus(['unsinn'])).toBe(STATUS.NEUTRAL)
  })
})

describe('ThresholdEvaluator (Schnittstelle)', () => {
  it('evaluatePlant() liefert die vereinbarte Struktur', () => {
    const result = new ThresholdEvaluator().evaluatePlant(plant)
    expect(result).toEqual({
      plantId: 'p1',
      moisture: expect.any(String),
      battery: expect.any(String),
      overall: expect.any(String),
    })
  })

  it('aggregiert Teilstatus über worstStatus', () => {
    const evaluator = new ThresholdEvaluator()
    evaluator.evaluateMoisture = () => STATUS.WARNING
    evaluator.evaluateBattery = () => STATUS.CRITICAL
    expect(evaluator.evaluatePlant(plant).overall).toBe(STATUS.CRITICAL)
  })

  it('buildNotifications() liefert ein Array', () => {
    const evaluator = new ThresholdEvaluator()
    expect(Array.isArray(evaluator.buildNotifications(plant, evaluator.evaluatePlant(plant)))).toBe(
      true,
    )
  })

  // TODO(PG1-61 / PG1-65): Tests für konkrete Grenzwerte hier ergänzen.
})

describe('SimulationEngine (Pipeline)', () => {
  it('tick() erhöht den Zähler, informiert Listener und mutiert die Eingabe nicht', () => {
    const engine = new SimulationEngine()
    const listener = vi.fn()
    const unsubscribe = engine.onTick(listener)
    const input = [plant]
    const tier = getTierById(TIER_IDS.MEDIUM)

    const output = engine.tick(input, tier)

    expect(engine.tickCount).toBe(1)
    expect(output).not.toBe(input)
    expect(listener).toHaveBeenCalledWith(output, expect.objectContaining({ tick: 1, tier }))

    unsubscribe()
    engine.tick(output, tier)
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('ruft je Pflanze die Hooks simulateMoistureStep & simulateBatteryStep auf', () => {
    const engine = new SimulationEngine()
    const moisture = vi.spyOn(engine, 'simulateMoistureStep')
    const battery = vi.spyOn(engine, 'simulateBatteryStep')
    engine.tick([plant, plant], getTierById(TIER_IDS.BASIC))
    expect(moisture).toHaveBeenCalledTimes(2)
    expect(battery).toHaveBeenCalledTimes(2)
  })

  // TODO(PG1-57): Tests für die Feuchte-Simulation hier ergänzen.
})
