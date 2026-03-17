import { useState, useMemo } from 'react';
import type { AnalysisResult, AnalysisWeights } from '../types';
import { parseDecklist } from '../parser';
import { analyzeDecklist } from '../claude';
import { ResultsDashboard } from '../components/ResultsDashboard';
import { SAMPLE_DECKS } from '../sampleDecks';

interface Props {
  weights: AnalysisWeights;
}

const PLACEHOLDER = `// Commander
1 Atraxa, Praetors' Voice

// Creatures
1 Eternal Witness
1 Deepglow Skate
...

// Instants
1 Cyclonic Rift
...

Paste your full decklist here in MTGO/Moxfield format.`;

export function AnalyzerPage({ weights }: Props) {
  const [decklist, setDecklist] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY as string | undefined;

  const preScan = useMemo(() => {
    if (!decklist.trim()) return null;
    return parseDecklist(decklist);
  }, [decklist]);

  async function handleAnalyze() {
    if (!decklist.trim()) return;
    if (!apiKey) {
      setError('No API key found. Set VITE_ANTHROPIC_API_KEY in your .env file.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const scan = parseDecklist(decklist);
      const res = await analyzeDecklist(decklist, scan, weights, apiKey);
      setResult(res);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setDecklist('');
    setResult(null);
    setError(null);
  }

  return (
    <div className="analyzer-layout">
      {/* ── Left: Input Panel ── */}
      <div className="input-panel">
        <h2>Paste Decklist</h2>
        <textarea
          className="deck-textarea"
          value={decklist}
          onChange={(e) => setDecklist(e.target.value)}
          placeholder={PLACEHOLDER}
          spellCheck={false}
        />

        {/* Pre-scan summary */}
        {preScan && preScan.totalCards > 0 && (
          <div className="pre-scan-badge">
            {preScan.totalCards} cards detected
            {preScan.commander ? ` · Commander: ${preScan.commander}` : ''}
            {preScan.landCount > 0 ? ` · ${preScan.landCount} lands` : ''}
            {preScan.suspectedFastMana.length > 0
              ? ` · Fast mana: ${preScan.suspectedFastMana.join(', ')}`
              : ''}
            {preScan.suspectedStaples.length > 0
              ? ` · Staples: ${preScan.suspectedStaples.slice(0, 3).join(', ')}${preScan.suspectedStaples.length > 3 ? ` +${preScan.suspectedStaples.length - 3} more` : ''}`
              : ''}
          </div>
        )}

        <div className="input-actions">
          <button
            className="btn btn-primary"
            onClick={handleAnalyze}
            disabled={loading || !decklist.trim()}
          >
            {loading ? 'Analyzing…' : 'Analyze Deck'}
          </button>
          <button className="btn btn-ghost" onClick={handleClear} disabled={loading}>
            Clear
          </button>
        </div>

        {/* Sample deck loaders */}
        <div>
          <div className="pre-scan-badge" style={{ marginBottom: 6 }}>Load a sample deck:</div>
          <div className="sample-btn-row">
            {SAMPLE_DECKS.map((deck) => (
              <button
                key={deck.name}
                className="sample-btn"
                onClick={() => {
                  setDecklist(deck.decklist);
                  setResult(null);
                  setError(null);
                }}
              >
                {deck.name}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="error-box">
            <strong>Error</strong>
            {error}
          </div>
        )}
      </div>

      {/* ── Right: Results ── */}
      <div>
        {loading && (
          <div className="loading-overlay">
            <div className="spinner" />
            <p>Claude is analyzing your deck…</p>
            <p style={{ fontSize: '.78rem', color: 'var(--text-dim)' }}>
              Evaluating mana base, combos, interaction, and more
            </p>
          </div>
        )}

        {!loading && result && (
          <ResultsDashboard result={result} weights={weights} />
        )}

        {!loading && !result && (
          <div className="empty-state">
            <div className="icon">⚡</div>
            <p>
              Paste your decklist and click <strong>Analyze Deck</strong> to get a detailed
              power level breakdown across Power, Difficulty, and Bookkeeping.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
