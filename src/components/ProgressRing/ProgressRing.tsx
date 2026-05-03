import "./ProgressRing.css";

interface ProgressRingProps {
  value: number;
  label: string;
  sublabel: string;
}

function ProgressRing({ value, label, sublabel }: ProgressRingProps) {
  const circumference = 2 * Math.PI * 44;
  const clamped = Math.max(0, Math.min(100, value));
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="progress-ring-wrap">
      <svg className="progress-ring" viewBox="0 0 120 120" role="img" aria-label={label}>
        <circle cx="60" cy="60" r="44" className="ring-track" />
        <circle
          cx="60"
          cy="60"
          r="44"
          className="ring-fill"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div className="ring-center">
        <strong>{value}%</strong>
        <span>{label}</span>
        <small>{sublabel}</small>
      </div>
    </div>
  );
}

export default ProgressRing;
