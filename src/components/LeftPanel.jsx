import { useGameState } from '../context/GameStateContext';
import './Panels.css';

export default function LeftPanel() {
  const { missions } = useGameState();

  return (
    <div className="side-panel left-panel animate-slide-in-left">
      <div className="glass-panel panel-content">
        <h2 className="panel-title">Active Missions</h2>
        <div className="mission-list">
          {missions.map((mission, i) => (
            <div key={i} className={`mission-card ${mission.completed ? 'completed' : ''}`}>
              <div className="mission-header">
                <h3>{mission.title}</h3>
                <span className="reward">+{mission.reward} ₹</span>
              </div>
              <p className="mission-desc text-xs">{mission.problemDetails}</p>
              <div className="mission-status">
                {mission.completed ? (
                  <span className="status-badge success">Completed</span>
                ) : (
                  <span className="status-badge pending">In Progress</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
