// A training stage looks like { name: 'Residency', min: 3, max: 4 }.
// min and max differ when programs have different lengths.

// Adds up all stages and returns the shortest and longest total.
export function totalYears(stages) {
  let min = 0
  let max = 0
  for (const stage of stages) {
    min += stage.min
    max += stage.max
  }
  return { min, max }
}

// { min: 11, max: 12 } -> "11–12 years"
export function formatYears({ min, max }) {
  if (min === max) {
    return min === 1 ? '1 year' : `${min} years`
  }
  return `${min}–${max} years`
}
