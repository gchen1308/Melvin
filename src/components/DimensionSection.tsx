import type { DimensionAnalysis } from '../types';
import { SectionCard } from './SectionCard';

interface Props {
  title: string;
  dimension: DimensionAnalysis;
}

export function DimensionSection({ title, dimension }: Props) {
  return (
    <SectionCard title={title} score={dimension.score} invertColor defaultOpen={false}>
      {dimension.summary && <p className="summary-text">{dimension.summary}</p>}
      {dimension.factors?.length > 0 && (
        <ul className="factor-list">
          {dimension.factors.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
