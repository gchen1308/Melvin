import type { AnalysisResult } from '../types';

interface Props {
  result: AnalysisResult;
}

const BRACKET_EMOJI: Record<string, string> = {
  Casual: '🌿',
  Focused: '⚔️',
  Optimized: '🔥',
  cEDH: '☠️',
};

export function BracketBadge({ result }: Props) {
  const cls = `bracket-badge bracket-${result.bracket.toLowerCase().replace(' ', '-')}`;
  return (
    <div className="bracket-row">
      <span className={cls}>
        {BRACKET_EMOJI[result.bracket]} {result.bracket}
      </span>
      <span className="commander-name">{result.commander}</span>
      <span className="archetype-text">— {result.archetype}</span>
    </div>
  );
}
