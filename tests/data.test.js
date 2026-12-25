import { describe, expect, it } from 'vitest'
import { doctors } from '../src/data/doctors.js'
import { books } from '../src/data/books.js'
import { voices } from '../src/data/voices.js'
import { organs } from '../src/data/organs.js'
import { doctorsForOrgan } from '../src/utils/doctors.js'

const organIds = organs.map((organ) => organ.id)

describe('site data', () => {
  it('has unique ids', () => {
    const doctorIds = doctors.map((doctor) => doctor.id)
    expect(new Set(organIds).size).toBe(organIds.length)
    expect(new Set(doctorIds).size).toBe(doctorIds.length)
  })

  it('gives every doctor exactly one voice, at a valid time', () => {
    const speakers = voices.map((voice) => voice.doctorId).sort()
    expect(speakers).toEqual(doctors.map((doctor) => doctor.id).sort())
    for (const voice of voices) {
      expect(voice.time).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/)
      expect(voice.beats).toHaveLength(3)
    }
  })

  it.each(books)('$title has authors, a licence and an official link', (book) => {
    expect(book.authors).not.toBe('')
    expect(book.license.name).toMatch(/^CC BY/)
    expect(book.url).toMatch(/^https:\/\/(?!.*\.pdf$)/)
  })

  it.each(organs)('$name has a source and at least one doctor', (organ) => {
    expect(organ.source.url).toMatch(/^https:\/\//)
    expect(doctorsForOrgan(doctors, organ.id).length).toBeGreaterThan(0)
  })

  it.each(doctors)('$name has sources, known organs and valid stages', (doctor) => {
    expect(doctor.sources.length).toBeGreaterThan(0)
    for (const id of doctor.organIds) {
      expect(organIds).toContain(id)
    }
    for (const stage of doctor.stages) {
      expect(stage.min).toBeGreaterThan(0)
      expect(stage.max).toBeGreaterThanOrEqual(stage.min)
    }
  })
})
