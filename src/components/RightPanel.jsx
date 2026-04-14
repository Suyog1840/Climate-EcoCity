import { useGameState } from '../context/GameStateContext';
import './Panels.css';

export default function RightPanel() {
  const { resources, buildSolution, selectedTile, currentLevelConfig, aiTradeOffWarning } = useGameState();

  const solutions = currentLevelConfig.solutions;

  return (
    <div className="side-panel right-panel animate-slide-in-right">
      <div className="glass-panel panel-content">
        <h2 className="panel-title">Build Solutions</h2>
        
        {selectedTile ? (
          <div style={{ color: '#4ade80', fontSize: '0.75rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            ✅ Plot Selected ({selectedTile.x}, {selectedTile.y})
          </div>
        ) : (
          <div style={{ color: '#fbbf24', fontSize: '0.75rem', marginBottom: '0.5rem', fontWeight: 'bold', animation: 'pulse 2s infinite' }}>
            ⚠️ Select a valid plot on the map first!
          </div>
        )}

        <div className="build-grid">
          {solutions.map(sol => {
            const tempDisabled = resources.funds < sol.cost || !selectedTile;
            return (
              <div 
                key={sol.id} 
                className={`build-card ${tempDisabled ? 'disabled' : ''}`}
                onMouseEnter={() => aiTradeOffWarning(sol.id)}
              >
                <div className="build-info">
                  <h3>{sol.name}</h3>
                  <span className="build-cost">₹{sol.cost}</span>
                </div>
                <p className="build-desc text-xs text-slate-400">Target: {sol.targetDesc}</p>
                <button 
                  disabled={tempDisabled}
                  className="build-btn"
                  onClick={() => buildSolution(sol.id)}
                >
                  Construct
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
