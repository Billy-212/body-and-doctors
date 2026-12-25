// Times are written as "HH:MM" with two digits, so comparing them as text
// gives the same order as comparing them as times.
export function sortByTime(voices) {
  return [...voices].sort((a, b) => a.time.localeCompare(b.time))
}

// The part of the day decides the colours of the top of the page.
export function partOfDay(time) {
  const hour = Number(time.slice(0, 2))
  if (hour < 9) return 'dawn'
  if (hour < 16) return 'day'
  if (hour < 20) return 'evening'
  return 'night'
}
