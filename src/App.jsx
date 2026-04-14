import { GameStateProvider } from './context/GameStateContext';
import TopBar from './components/TopBar';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';
import ChatPanel from './components/ChatPanel';
import CityMap from './components/CityMap';
import KnowledgePopup from './components/KnowledgePopup';

function App() {
  return (
    <GameStateProvider>
      <div className="app-container">
        <TopBar />
        <LeftPanel />
        <RightPanel />
        <ChatPanel />
        <CityMap />
        <KnowledgePopup />
      </div>
    </GameStateProvider>
  );
}

export default App;
