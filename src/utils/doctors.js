import { totalYears } from './training.js'

// Doctors who treat the given organ.
export function doctorsForOrgan(doctors, organId) {
  return doctors.filter((doctor) => doctor.organIds.includes(organId))
}

// Keeps the doctors that match ALL conditions. An empty condition matches everyone.
export function filterDoctors(doctors, { query = '', kind = '', organId = '' }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)

  return doctors.filter((doctor) => {
    const text = [doctor.name, doctor.does, ...doctor.study].join(' ').toLowerCase()
    const matchesQuery = words.every((word) => text.includes(word))
    const matchesKind = kind === '' || doctor.kind === kind
    const matchesOrgan = organId === '' || doctor.organIds.includes(organId)
    return matchesQuery && matchesKind && matchesOrgan
  })
}

// Returns a sorted copy; the original array is not changed.
export function sortDoctors(doctors, order) {
  const copy = [...doctors]
  if (order === 'shortest') {
    return copy.sort((a, b) => {
      const first = totalYears(a.stages)
      const second = totalYears(b.stages)
      return first.min - second.min || first.max - second.max || a.name.localeCompare(b.name)
    })
  }
  return copy.sort((a, b) => a.name.localeCompare(b.name))
}
