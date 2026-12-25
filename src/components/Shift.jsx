import { useEffect, useRef } from 'react'
import { partOfDay } from '../utils/shift.js'

// The top of the page: one hospital day. Choose an hour to hear that doctor.
// onSelect only changes the doctor; onContinue also moves the reader to the voice.
export default function Shift({ voices, doctors, selectedId, headingRef, onSelect, onContinue, children }) {
  const hours = useRef(null)
  const nameOf = (id) => doctors.find((doctor) => doctor.id === id).name

  const index = voices.findIndex((item) => item.doctorId === selectedId)
  const voice = voices[index]
  const next = voices[(index + 1) % voices.length] // after the last hour, start again

  // On a phone the hours scroll sideways, so keep the chosen one on screen.
  useEffect(() => {
    const chosen = hours.current.querySelector('[aria-pressed="true"]')
    hours.current.scrollLeft = chosen.offsetLeft - 20
  }, [selectedId])

  return (
    <div className={`shift shift--${partOfDay(voice.time)}`}>
      {children}
      <div className="shift__grid">
        <ol className="shift__hours" ref={hours} aria-label="Choose an hour">
          {voices.map((item) => (
            <li key={item.doctorId}>
              <button
                type="button"
                aria-pressed={item.doctorId === selectedId}
                onClick={() => onSelect(item.doctorId)}
              >
                <time>{item.time}</time> {nameOf(item.doctorId)}
              </button>
            </li>
          ))}
        </ol>

        <article className="voice" aria-live="polite">
          <h2 ref={headingRef} tabIndex={-1}>
            {nameOf(selectedId)}, {voice.time}
          </h2>
          <p className="voice__moment">{voice.moment}</p>
          {/* The key makes React rebuild the lines for each doctor, which restarts the animation. */}
          <div key={selectedId}>
            {voice.beats.map((beat) => (
              <div className="voice__beat" key={beat.when}>
                <p className="voice__when">{beat.when}</p>
                <p className="voice__text">{beat.text}</p>
              </div>
            ))}
          </div>
          <button type="button" className="voice__next" onClick={() => onContinue(next.doctorId)}>
            Next: {nameOf(next.doctorId)}, {next.time}
          </button>
          <p className="voice__note">Fiction, written for this site. These are not quotes from real doctors.</p>
        </article>
      </div>
    </div>
  )
}
