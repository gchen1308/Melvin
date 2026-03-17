import type { PowerAnalysis } from '../types';
import type { AnalysisWeights } from '../types';
import { SectionCard } from './SectionCard';
import { SubBar } from './SubBar';

interface Props {
  power: PowerAnalysis;
  weights: AnalysisWeights;
}

const SUB_LABELS: Record<string, string> = {
  mana_base: 'Mana Base',
  fast_mana: 'Fast Mana',
  commander_quality: 'Commander Quality',
  combo_potential: 'Combo Potential',
  interaction: 'Interaction',
  card_quality: 'Card Quality',
  consistency: 'Consistency',
};

export function PowerSection({ power, weights }: Props) {
  const subs = power.subcategories;
  const combos = subs.combo_potential.combos_found ?? [];

  return (
    <SectionCard title="Power Level" score={power.score} defaultOpen>
      {power.summary && <p className="summary-text">{power.summary}</p>}

      {/* Subcategory bars */}
      {(Object.keys(SUB_LABELS) as Array<keyof typeof subs>).map((key) => {
        const sub = subs[key];
        const weight = weights[key as keyof AnalysisWeights] as number;
        return (
          <SubBar
            key={key}
            name={SUB_LABELS[key]}
            score={sub.score}
            notes={sub.notes}
            weight={weight}
          />
        );
      })}

      {/* Combo callout */}
      {combos.length > 0 && (
        <div className="combo-callout">
          <h4>Known Combo Lines ({combos.length})</h4>
          <ul className="combo-list">
            {combos.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Standout cards */}
      {power.standout_cards?.length > 0 && (
        <div className="card-tag-section">
          <div className="card-tag-label">Standout Cards</div>
          <div className="card-tags">
            {power.standout_cards.map((c) => (
              <span key={c} className="card-tag standout">{c}</span>
            ))}
          </div>
        </div>
      )}

      {/* Weaknesses */}
      {power.weaknesses?.length > 0 && (
        <div className="card-tag-section">
          <div className="card-tag-label">Weaknesses / Gaps</div>
          <div className="card-tags">
            {power.weaknesses.map((w) => (
              <span key={w} className="card-tag weakness">{w}</span>
            ))}
          </div>
        </div>
      )}
    </SectionCard>
  );
}
