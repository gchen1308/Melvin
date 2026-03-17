interface Props {
  name: string;
  score: number;
  notes: string;
  weight?: number;
}

function barColor(score: number): string {
  if (score <= 25) return '#ef4444';
  if (score <= 50) return '#f5c842';
  if (score <= 75) return '#3fcf6e';
  return '#7c6af5';
}

export function SubBar({ name, score, notes, weight = 1 }: Props) {
  const color = barColor(score);
  const isDownweighted = weight < 0.5;
  const isUpweighted = weight > 1.5;

  return (
    <div className="sub-category">
      <div className="sub-category-header">
        <span className="sub-category-name">
          {name}
          {isDownweighted && <span style={{ fontSize: '.68rem', color: 'var(--text-dim)', marginLeft: 5 }}>↓ low weight</span>}
          {isUpweighted && <span style={{ fontSize: '.68rem', color: 'var(--accent)', marginLeft: 5 }}>↑ high weight</span>}
        </span>
        <span className="sub-category-score">{score}/100</span>
      </div>
      <div className="sub-bar-track">
        <div
          className="sub-bar-fill"
          style={{ width: `${score}%`, background: color, opacity: isDownweighted ? 0.4 : 1 }}
        />
      </div>
      {notes && <div className="sub-notes">{notes}</div>}
    </div>
  );
}
