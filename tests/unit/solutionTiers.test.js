import { describe, expect, it } from 'vitest'
import {
  DEFAULT_TIER_ID,
  SOLUTION_TIERS,
  TIER_IDS,
  getTierById,
  isValidTierId,
} from '@/models/solutionTiers.js'

describe('solutionTiers', () => {
  it('definiert genau die 3 Tiers basic, medium, automated', () => {
    expect(SOLUTION_TIERS.map((t) => t.id)).toEqual(Object.values(TIER_IDS))
  })

  it('jedes Tier hat vollständige Pflichtfelder', () => {
    SOLUTION_TIERS.forEach((tier) => {
      expect(tier.name).toBeTruthy()
      expect(tier.components.length).toBeGreaterThan(0)
      expect(Object.keys(tier.capabilities).sort()).toEqual(
        ['autoIrrigation', 'batteryMonitoring', 'moistureSensors', 'notifications'].sort(),
      )
      expect(tier.costs.oneTimeEur).toBeGreaterThanOrEqual(0)
      expect(tier.costs.yearlyEur).toBeGreaterThanOrEqual(0)
    })
  })

  it('Daten sind schreibgeschützt', () => {
    expect(Object.isFrozen(SOLUTION_TIERS)).toBe(true)
    expect(Object.isFrozen(SOLUTION_TIERS[0].capabilities)).toBe(true)
  })

  it('Lookup-Helfer', () => {
    expect(isValidTierId(DEFAULT_TIER_ID)).toBe(true)
    expect(isValidTierId('premium')).toBe(false)
    expect(getTierById(TIER_IDS.AUTOMATED).capabilities.autoIrrigation).toBe(true)
  })
})
