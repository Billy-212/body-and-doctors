import TrainingPath from './TrainingPath.jsx'

export default function DoctorRow({ doctor, longest }) {
  return (
    <article className="doctor">
      <div className="doctor__intro">
        <h3>{doctor.name}</h3>
        <p>{doctor.does}</p>
      </div>

      <div>
        <h4>What to study</h4>
        <ul className="doctor__study">
          {doctor.study.map((subject) => (
            <li key={subject}>{subject}</li>
          ))}
        </ul>
      </div>

      <div>
        <TrainingPath stages={doctor.stages} longest={longest} />
        <p className="source">
          Sources:{' '}
          {doctor.sources.map((source, index) => (
            <span key={source.url}>
              {index > 0 && ', '}
              <a href={source.url}>{source.name}</a>
            </span>
          ))}
        </p>
      </div>
    </article>
  )
}
