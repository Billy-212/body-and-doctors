import { useRef, useState } from 'react'
import BodyMap from './components/BodyMap.jsx'
import Books from './components/Books.jsx'
import DoctorFilters from './components/DoctorFilters.jsx'
import DoctorRow from './components/DoctorRow.jsx'
import OrganPanel from './components/OrganPanel.jsx'
import Shift from './components/Shift.jsx'
import { books } from './data/books.js'
import { doctors } from './data/doctors.js'
import { organs } from './data/organs.js'
import { voices } from './data/voices.js'
import { doctorsForOrgan, filterDoctors, sortDoctors } from './utils/doctors.js'
import { sortByTime } from './utils/shift.js'
import { totalYears } from './utils/training.js'

const noFilters = { query: '', kind: '', organId: '' }
const kinds = [...new Set(doctors.map((doctor) => doctor.kind))]
const longest = Math.max(...doctors.map((doctor) => totalYears(doctor.stages).max))
const shift = sortByTime(voices)

// Scrolls to a heading and focuses it, so keyboard and screen-reader users move there too.
function moveTo(heading) {
  heading.current.focus({ preventScroll: true })
  heading.current.scrollIntoView()
}

export default function App() {
  const [speakerId, setSpeakerId] = useState('general-surgeon')
  const [selectedOrganId, setSelectedOrganId] = useState('heart')
  const [filters, setFilters] = useState(noFilters)
  const [order, setOrder] = useState('name')
  const voiceHeading = useRef(null)
  const doctorsHeading = useRef(null)

  const selectedOrgan = organs.find((organ) => organ.id === selectedOrganId)
  const visibleDoctors = sortDoctors(filterDoctors(doctors, filters), order)

  function showDoctorsForOrgan() {
    setFilters({ ...noFilters, organId: selectedOrganId })
    moveTo(doctorsHeading)
  }

  function readVoice(doctorId) {
    setSpeakerId(doctorId)
    moveTo(voiceHeading)
  }

  return (
    <>
      <Shift
        voices={shift}
        doctors={doctors}
        selectedId={speakerId}
        headingRef={voiceHeading}
        onSelect={setSpeakerId}
        onContinue={readVoice}
      >
        <header className="header">
          <p className="header__name">Body &amp; Doctors</p>
          <nav aria-label="Sections">
            <a href="#body">The body</a>
            <a href="#doctors">The doctors</a>
            <a href="#books">Free books</a>
          </nav>
          <h1>Inside a doctor’s head</h1>
          <p className="header__lead">Twelve doctors, one day. Pick an hour.</p>
        </header>
      </Shift>

      <main>
        <section id="body" className="anatomy" aria-labelledby="body-title">
          <h2 id="body-title">The body they look after</h2>
          <BodyMap organs={organs} selectedId={selectedOrganId} onSelect={setSelectedOrganId} />
          <div>
            <div className="organ-buttons">
              {organs.map((organ) => (
                <button
                  key={organ.id}
                  type="button"
                  aria-pressed={organ.id === selectedOrganId}
                  onClick={() => setSelectedOrganId(organ.id)}
                >
                  {organ.name}
                </button>
              ))}
            </div>
            <OrganPanel
              organ={selectedOrgan}
              doctors={doctorsForOrgan(doctors, selectedOrganId)}
              onShowDoctors={showDoctorsForOrgan}
            />
          </div>
        </section>

        <section id="doctors" aria-labelledby="doctors-title">
          <h2 id="doctors-title" ref={doctorsHeading} tabIndex={-1}>How to become one of them</h2>
          <p className="lead">
            Training times are for the <strong>United States</strong>. Other countries, including China, organise
            medical education differently, so check the rules where you plan to study. The doctors’ thoughts are fiction.
          </p>
          <DoctorFilters
            filters={filters}
            order={order}
            kinds={kinds}
            organs={organs}
            onChange={setFilters}
            onOrderChange={setOrder}
          />
          <p role="status">
            Showing {visibleDoctors.length} of {doctors.length} doctors
          </p>
          {visibleDoctors.length === 0 && (
            <p>
              No doctor matches these filters.{' '}
              <button type="button" className="button" onClick={() => setFilters(noFilters)}>Clear filters</button>
            </p>
          )}
          {visibleDoctors.map((doctor) => (
            <DoctorRow
              key={doctor.id}
              doctor={doctor}
              voice={voices.find((voice) => voice.doctorId === doctor.id)}
              longest={longest}
              onRead={readVoice}
            />
          ))}
        </section>

        <section aria-labelledby="start-title">
          <h2 id="start-title">What you can do while still at school</h2>
          <ul className="lead">
            <li>
              Take biology, chemistry and maths. The{' '}
              <a href="https://www.bls.gov/ooh/healthcare/dentists.htm">BLS page on dentists</a> suggests these subjects.
            </li>
            <li>
              Look for combined programs. Some US medical schools join college and medical school into 6 to 8 years (
              <a href="https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm">BLS</a>).
            </li>
            <li>Open one of the free books below and read the first chapter.</li>
          </ul>
        </section>

        <section id="books" aria-labelledby="books-title">
          <h2 id="books-title">Free books</h2>
          <p className="lead">Real textbooks, free and legal to read. Each button opens the book’s official page.</p>
          <Books books={books} />
        </section>
      </main>

      <footer className="footer">A learning project. It is not medical advice.</footer>
    </>
  )
}
