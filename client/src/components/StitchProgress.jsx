import { STATUSES } from '../utils/format';

// Four knots on a thread; the gold thread grows as the order moves forward
export default function StitchProgress({ status }) {
  const index = STATUSES.indexOf(status);
  const percent = (index / (STATUSES.length - 1)) * 100;

  return (
    <div className="progress" aria-label={`Progress: ${status}`}>
      <div className="progress-track">
        <div className="progress-thread" style={{ width: `${percent}%` }} />
      </div>
      <div className="progress-knots">
        {STATUSES.map((s, i) => (
          <span
            key={s}
            title={s}
            className={`knot ${i <= index ? 'done' : ''} ${i === index ? 'current' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}