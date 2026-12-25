import { describe, expect, it } from 'vitest'
import { partOfDay, sortByTime } from '../src/utils/shift.js'

describe('sortByTime', () => {
  it('puts the earliest first and keeps the original array', () => {
    const list = [{ time: '21:10' }, { time: '06:30' }, { time: '10:15' }]
    expect(sortByTime(list).map((item) => item.time)).toEqual(['06:30', '10:15', '21:10'])
    expect(list[0].time).toBe('21:10')
  })
})

describe('partOfDay', () => {
  it.each([
    ['08:59', 'dawn'],
    ['09:00', 'day'],
    ['15:59', 'day'],
    ['16:00', 'evening'],
    ['20:00', 'night'],
  ])('%s is %s', (time, part) => {
    expect(partOfDay(time)).toBe(part)
  })
})
