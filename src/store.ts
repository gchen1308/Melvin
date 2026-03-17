import { useState, useCallback } from 'react';
import type { AnalysisWeights } from './types';
import { DEFAULT_WEIGHTS } from './types';

// Simple hook-based store for weights — no external state lib needed
export function useWeights() {
  const [weights, setWeights] = useState<AnalysisWeights>(() => {
    try {
      const saved = localStorage.getItem('deck-analyzer-weights');
      return saved ? { ...DEFAULT_WEIGHTS, ...JSON.parse(saved) } : DEFAULT_WEIGHTS;
    } catch {
      return DEFAULT_WEIGHTS;
    }
  });

  const updateWeight = useCallback((key: keyof AnalysisWeights, value: number) => {
    setWeights((prev) => {
      const next = { ...prev, [key]: value };
      try {
        localStorage.setItem('deck-analyzer-weights', JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const resetWeights = useCallback(() => {
    setWeights(DEFAULT_WEIGHTS);
    try {
      localStorage.removeItem('deck-analyzer-weights');
    } catch {}
  }, []);

  return { weights, updateWeight, resetWeights };
}
