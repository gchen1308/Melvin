import { useState } from 'react';

interface Props {
  title: string;
  score: number;
  invertColor?: boolean;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function pillColor(score: number, invert: boolean): string {
  if (invert) {
    if (score <= 30) return 'var(--score-low)';
    if (score <= 55) return 'var(--score-mid)';
    return 'var(--score-high)';
  }
  if (score <= 30) return 'var(--score-high)';
  if (score <= 55) return 'var(--score-mid)';
  if (score <= 80) return 'var(--score-low)';
  return 'var(--score-vhigh)';
}

export function SectionCard({ title, score, invertColor = false, defaultOpen = true, children }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const color = pillColor(score, invertColor);

  return (
    <div className="section-card">
      <button
        className={`section-header${open ? ' open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <h3>{title}</h3>
        <span
          className="section-score-pill"
          style={{ '--pill-color': color } as React.CSSProperties}
        >
          {score}/100
        </span>
        <span className={`chevron${open ? ' open' : ''}`}>▼</span>
      </button>
      {open && <div className="section-body">{children}</div>}
    </div>
  );
}
