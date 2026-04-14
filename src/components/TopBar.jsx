import { useGameState } from '../context/GameStateContext';
import './TopBar.css';

export default function TopBar() {
  const { resources, level, currentLevelConfig } = useGameState();

  const ResourceItem = ({ label, value, colorVar, max = 100 }) => (
    <div className="resource-item glass-panel">
      <span className="resource-label">{label}</span>
      <div className="resource-val-container">
        <div className="resource-dot" style={{ backgroundColor: `var(${colorVar})` }} />
        <span className="resource-val">
          {value}
          <span className="resource-max">{label !== 'Funds' ? `/${max}` : ''}</span>
        </span>
      </div>
    </div>
  );

  return (
    <div className="topbar-container animate-fade-in">
      
      <div className="level-indicator glass-panel">
        <h1 className="level-title">
          Level {level}: {currentLevelConfig.name}
        </h1>
      </div>

      <div className="resources-container">
        <ResourceItem label="Water" value={resources.water} colorVar="--res-water" />
        <ResourceItem label="Pollution" value={resources.pollution} colorVar="--res-pollution" />
        <ResourceItem label="Energy" value={resources.energy} colorVar="--res-energy" />
        <ResourceItem label="Green Cover" value={resources.greenCover} colorVar="--res-green" />
        <ResourceItem label="Happiness" value={resources.happiness} colorVar="--res-happiness" />
        <ResourceItem label="Funds" value={`₹${resources.funds}`} colorVar="--res-funds" max={Infinity} />
      </div>

    </div>
  );
}
