import { describe, expect, it } from 'vitest'
import { doctorsForOrgan, filterDoctors, sortDoctors } from '../src/utils/doctors.js'

// Small made-up data, so these tests do not break when the real data changes.
const zoe = { name: 'Zoe', kind: 'Surgery', organIds: ['bones'], does: 'Fixes legs', study: ['Anatomy'], stages: [{ min: 2, max: 3 }] }
const adam = { name: 'Adam', kind: 'Medicine', organIds: ['heart', 'lungs'], does: 'Treats hearts', study: ['Anatomy'], stages: [{ min: 5, max: 5 }] }
const bea = { name: 'Bea', kind: 'Medicine', organIds: ['lungs'], does: 'Treats lungs', study: ['Breathing'], stages: [{ min: 2, max: 2 }] }
const all = [zoe, adam, bea]

describe('doctorsForOrgan', () => {
  it('finds every doctor linked to the organ', () => {
    expect(doctorsForOrgan(all, 'lungs')).toEqual([adam, bea])
  })
})

describe('filterDoctors', () => {
  it('returns everyone when there are no conditions', () => {
    expect(filterDoctors(all, {})).toEqual(all)
  })

  it('ignores letter case and extra spaces', () => {
    expect(filterDoctors(all, { query: '  HEARTS ' })).toEqual([adam])
  })

  it('needs every word to match, in any field', () => {
    expect(filterDoctors(all, { query: 'anatomy legs' })).toEqual([zoe])
  })

  it('combines type and body part', () => {
    expect(filterDoctors(all, { kind: 'Medicine', organId: 'heart' })).toEqual([adam])
    expect(filterDoctors(all, { kind: 'Surgery', organId: 'heart' })).toEqual([])
  })
})

describe('sortDoctors', () => {
  it('sorts by name without changing the original array', () => {
    expect(sortDoctors(all, 'name')).toEqual([adam, bea, zoe])
    expect(all).toEqual([zoe, adam, bea])
  })

  it('puts the shortest training first and compares the maximum on a tie', () => {
    expect(sortDoctors(all, 'shortest')).toEqual([bea, zoe, adam])
  })
})
