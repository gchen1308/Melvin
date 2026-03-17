import { useState } from 'react';
import { useWeights } from './store';
import { AnalyzerPage } from './pages/AnalyzerPage';
import { ConfigPage } from './pages/ConfigPage';

type Page = 'analyzer' | 'config';

export default function App() {
  const [page, setPage] = useState<Page>('analyzer');
  const { weights, updateWeight, resetWeights } = useWeights();

  return (
    <div className="app-shell">
      <nav className="app-nav">
        <div className="nav-brand">
          ⚡ <span>EDH</span> Analyzer
        </div>
        <div className="nav-links">
          <button
            className={`nav-link${page === 'analyzer' ? ' active' : ''}`}
            onClick={() => setPage('analyzer')}
          >
            Analyzer
          </button>
          <button
            className={`nav-link${page === 'config' ? ' active' : ''}`}
            onClick={() => setPage('config')}
          >
            Configure Weights
          </button>
        </div>
      </nav>

      <main className="page">
        {page === 'analyzer' && <AnalyzerPage weights={weights} />}
        {page === 'config' && (
          <ConfigPage
            weights={weights}
            updateWeight={updateWeight}
            resetWeights={resetWeights}
          />
        )}
      </main>
    </div>
  );
}
