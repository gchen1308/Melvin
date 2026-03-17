// Core analysis response from Claude
export interface AnalysisResult {
  commander: string;
  archetype: string;
  bracket: 'Casual' | 'Focused' | 'Optimized' | 'cEDH';
  power: PowerAnalysis;
  difficulty: DimensionAnalysis;
  bookkeeping: DimensionAnalysis;
  overall_notes: string;
}

export interface PowerAnalysis {
  score: number;
  summary: string;
  subcategories: {
    mana_base: SubcategoryScore;
    fast_mana: SubcategoryScore;
    commander_quality: SubcategoryScore;
    combo_potential: ComboPotentialScore;
    interaction: SubcategoryScore;
    card_quality: SubcategoryScore;
    consistency: SubcategoryScore;
  };
  standout_cards: string[];
  weaknesses: string[];
}

export interface SubcategoryScore {
  score: number;
  notes: string;
}

export interface ComboPotentialScore extends SubcategoryScore {
  combos_found: string[];
}

export interface DimensionAnalysis {
  score: number;
  summary: string;
  factors: string[];
}

// Pre-scan result from client-side parser
export interface PreScanResult {
  totalCards: number;
  commander: string | null;
  landCount: number;
  creatureCount: number;
  instantCount: number;
  sorceryCount: number;
  artifactCount: number;
  enchantmentCount: number;
  planeswalkerCount: number;
  avgCmcEstimate: number | null;
  suspectedFastMana: string[];
  suspectedStaples: string[];
  suspectedTutors: string[];
}

// Configuration weights — each 0–2, default 1.0 (normal weight)
export interface AnalysisWeights {
  // Power subcategory weights
  mana_base: number;
  fast_mana: number;
  commander_quality: number;
  combo_potential: number;
  interaction: number;
  card_quality: number;
  consistency: number;
  // Top-level dimension weights
  power_dimension: number;
  difficulty_dimension: number;
  bookkeeping_dimension: number;
}

export const DEFAULT_WEIGHTS: AnalysisWeights = {
  mana_base: 1.0,
  fast_mana: 1.0,
  commander_quality: 1.0,
  combo_potential: 1.0,
  interaction: 1.0,
  card_quality: 1.0,
  consistency: 1.0,
  power_dimension: 1.0,
  difficulty_dimension: 1.0,
  bookkeeping_dimension: 1.0,
};

export const BRACKET_ORDER = ['Casual', 'Focused', 'Optimized', 'cEDH'] as const;
