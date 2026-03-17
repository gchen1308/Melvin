import type { AnalysisWeights } from '../types';

interface Props {
  weights: AnalysisWeights;
  updateWeight: (key: keyof AnalysisWeights, value: number) => void;
  resetWeights: () => void;
}

interface WeightDef {
  key: keyof AnalysisWeights;
  label: string;
  hint: string;
}

const POWER_SUBCATEGORY_WEIGHTS: WeightDef[] = [
  {
    key: 'mana_base',
    label: 'Mana Base',
    hint: 'Fetchlands, shocks, duals, Triomes — vs. taplands and basics. Raise this to penalize decks with weak mana more heavily.',
  },
  {
    key: 'fast_mana',
    label: 'Fast Mana',
    hint: 'Sol Ring, Mana Crypt, Jeweled Lotus, mana dorks, ritual effects. Raise to make fast mana the dominant scoring factor.',
  },
  {
    key: 'commander_quality',
    label: 'Commander Quality',
    hint: 'How much the commander itself drives power: card advantage, combo lines, high EDHREC salt. Raise for commander-centric metas.',
  },
  {
    key: 'combo_potential',
    label: 'Combo Potential',
    hint: 'Infinite combos and two-card win conditions present in the list. Lower this for a more "goodstuff" scoring model.',
  },
  {
    key: 'interaction',
    label: 'Interaction Suite',
    hint: 'Free counterspells, cheap removal, boardwipes. Raise this if your meta rewards reactive decks.',
  },
  {
    key: 'card_quality',
    label: 'Card Quality & Staples',
    hint: 'Rhystic Study, Smothering Tithe, Cyclonic Rift, Dockside, etc. Overall raw power of individual cards.',
  },
  {
    key: 'consistency',
    label: 'Consistency & Redundancy',
    hint: 'Tutors, cantrips, card draw density, redundant pieces. Raise for combo-heavy metas where consistency is king.',
  },
];

const DIMENSION_WEIGHTS: WeightDef[] = [
  {
    key: 'power_dimension',
    label: 'Power (overall dimension)',
    hint: 'How much the Power dimension contributes to your composite view. Normally left at 1.0.',
  },
  {
    key: 'difficulty_dimension',
    label: 'Difficulty to Play',
    hint: 'Weight for how much piloting complexity matters in your assessment.',
  },
  {
    key: 'bookkeeping_dimension',
    label: 'Bookkeeping / Tedium',
    hint: 'Weight for how much table overhead matters when evaluating a deck.',
  },
];

function WeightSlider({
  def,
  value,
  onChange,
}: {
  def: WeightDef;
  value: number;
  onChange: (v: number) => void;
}) {
  const display = value.toFixed(2);
  return (
    <div className="weight-row">
      <div className="weight-label-row">
        <span className="weight-name">{def.label}</span>
        <span className="weight-val">{display}×</span>
      </div>
      <div className="weight-hint">{def.hint}</div>
      <input
        className="weight-slider"
        type="range"
        min={0}
        max={2}
        step={0.05}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}

export function ConfigPage({ weights, updateWeight, resetWeights }: Props) {
  return (
    <div className="config-page">
      <h1>Analysis Configuration</h1>
      <p className="page-desc">
        Adjust how each factor is weighted when Claude calculates your deck's power score. 
        These weights are sent to Claude as part of the analysis prompt, so they directly 
        influence the final scores. Settings persist in your browser.
      </p>

      <div className="config-sections">
        {/* Power subcategory weights */}
        <div className="config-section">
          <div className="config-section-header">
            <h2>Power Score — Subcategory Weights</h2>
            <p className="section-desc">
              Each weight is a multiplier (0 = ignore, 1.0 = normal, 2.0 = double emphasis). 
              Claude is instructed to weight each subcategory accordingly when rolling up 
              to the final Power score.
            </p>
          </div>
          {POWER_SUBCATEGORY_WEIGHTS.map((def) => (
            <WeightSlider
              key={def.key}
              def={def}
              value={weights[def.key] as number}
              onChange={(v) => updateWeight(def.key, v)}
            />
          ))}
        </div>

        {/* Dimension weights */}
        <div className="config-section">
          <div className="config-section-header">
            <h2>Dimension Weights</h2>
            <p className="section-desc">
              Control the relative importance of each top-level dimension in how Claude 
              frames its analysis and overall notes.
            </p>
          </div>
          {DIMENSION_WEIGHTS.map((def) => (
            <WeightSlider
              key={def.key}
              def={def}
              value={weights[def.key] as number}
              onChange={(v) => updateWeight(def.key, v)}
            />
          ))}
        </div>

        <div className="config-reset-row">
          <button className="btn btn-ghost" onClick={resetWeights}>
            Reset All to Default
          </button>
        </div>
      </div>
    </div>
  );
}
