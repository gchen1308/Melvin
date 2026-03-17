interface Props {
  label: string;
  score: number;
  /** If true, low score = green (difficulty/bookkeeping). If false, high score = green (power). */
  invertColor?: boolean;
}

function scoreColor(score: number, invert: boolean): string {
  // For power: high is good (green), low is bad (red) — but we show power on its own scale
  // For difficulty/bookkeeping: high = red (bad), low = green (good)
  const t = score / 100;
  if (invert) {
    // 0 = green, 50 = yellow, 80+ = red
    if (score <= 30) return 'var(--score-low)';
    if (score <= 55) return 'var(--score-mid)';
    if (score <= 80) return 'var(--score-high)';
    return 'var(--score-vhigh)';
  } else {
    // Power: 0-30 = red (weak), 30-60 = yellow (mid), 60-85 = green (good), 85+ = purple (cEDH)
    if (score <= 30) return 'var(--score-high)';
    if (score <= 55) return 'var(--score-mid)';
    if (score <= 80) return 'var(--score-low)';
    return 'var(--score-vhigh)';
  }
  void t;
}

export function ScoreCard({ label, score, invertColor = false }: Props) {
  const color = scoreColor(score, invertColor);
  return (
    <div className="score-card" style={{ '--card-color': color } as React.CSSProperties}>
      <div className="label">{label}</div>
      <div>
        <span className="score-num">{score}</span>
        <span className="score-denom">/100</span>
      </div>
      <div className="score-bar-wrap">
        <div className="score-bar-fill" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}
