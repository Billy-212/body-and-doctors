import { describe, expect, it } from 'vitest'
import { formatYears, totalYears } from '../src/utils/training.js'

describe('totalYears', () => {
  it('adds the shortest and longest times separately', () => {
    const stages = [{ min: 4, max: 4 }, { min: 3, max: 4 }]
    expect(totalYears(stages)).toEqual({ min: 7, max: 8 })
  })

  it('is zero when there are no stages', () => {
    expect(totalYears([])).toEqual({ min: 0, max: 0 })
  })
})

describe('formatYears', () => {
  it('shows one number, a range, or the singular', () => {
    expect(formatYears({ min: 8, max: 8 })).toBe('8 years')
    expect(formatYears({ min: 11, max: 12 })).toBe('11–12 years')
    expect(formatYears({ min: 1, max: 1 })).toBe('1 year')
  })
})
