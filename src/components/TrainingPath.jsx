import { formatYears, totalYears } from '../utils/training.js'

// Draws the training stages as one bar. `longest` is the longest path on the
// site: every bar uses the same scale, so paths can be compared by eye.
export default function TrainingPath({ stages, longest }) {
  const toPercent = (years) => `${(years / longest) * 100}%`

  return (
    <div className="path">
      <p className="path__total">
        <strong>{formatYears(totalYears(stages))}</strong> after high school
      </p>
      <div className="path__bar" aria-hidden="true">
        {stages.map((stage, index) => (
          <span key={stage.name} className={`path__stage path__stage--${index + 1}`} style={{ width: toPercent(stage.max) }} />
        ))}
      </div>
      <ol className="path__list">
        {stages.map((stage, index) => (
          <li key={stage.name} className={`path__item path__item--${index + 1}`}>
            {stage.name}: {formatYears(stage)}
          </li>
        ))}
      </ol>
    </div>
  )
}
