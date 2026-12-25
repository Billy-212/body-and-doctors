export default function OrganPanel({ organ, doctors, onShowDoctors }) {
  return (
    <article className="organ-panel" aria-live="polite">
      <p className="organ-panel__system">{organ.system}</p>
      <h3>{organ.name}</h3>
      <p>{organ.summary}</p>

      <h4>Who treats it</h4>
      <ul className="organ-panel__doctors">
        {doctors.map((doctor) => (
          <li key={doctor.id}>{doctor.name}</li>
        ))}
      </ul>

      <button type="button" className="button" onClick={onShowDoctors}>
        See how to become one
      </button>
      <p className="source">
        Source: <a href={organ.source.url}>{organ.source.name}</a>
      </p>
    </article>
  )
}
