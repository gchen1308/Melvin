import type { AnalysisResult, AnalysisWeights } from '../types';
import { ScoreCard } from './ScoreCard';
import { BracketBadge } from './BracketBadge';
import { PowerSection } from './PowerSection';
import { DimensionSection } from './DimensionSection';

interface Props {
  result: AnalysisResult;
  weights: AnalysisWeights;
}

export function ResultsDashboard({ result, weights }: Props) {
  return (
    <div className="results-panel">
      {/* Header row */}
      <BracketBadge result={result} />

      {/* Score cards */}
      <div className="score-row">
        <ScoreCard label="Power Level" score={result.power.score} />
        <ScoreCard label="Difficulty" score={result.difficulty.score} invertColor />
        <ScoreCard label="Bookkeeping" score={result.bookkeeping.score} invertColor />
      </div>

      {/* Power deep-dive */}
      <PowerSection power={result.power} weights={weights} />

      {/* Difficulty */}
      <DimensionSection title="Difficulty to Play" dimension={result.difficulty} />

      {/* Bookkeeping */}
      <DimensionSection title="Table Bookkeeping / Tedium" dimension={result.bookkeeping} />

      {/* Overall notes */}
      {result.overall_notes && (
        <div className="overall-notes">
          <h3>Overall Notes</h3>
          <p>{result.overall_notes}</p>
        </div>
      )}
    </div>
  );
}
