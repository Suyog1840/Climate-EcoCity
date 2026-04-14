import { createContext, useContext, useState } from 'react';
import levelsConfig from './levelsConfig'; // create a separate file for config clarity

const GameStateContext = createContext();

export const useGameState = () => useContext(GameStateContext);

export const GameStateProvider = ({ children }) => {
  const [level, setLevel] = useState(1);
  const [selectedTile, setSelectedTile] = useState(null);
  
  const [resources, setResources] = useState({
    water: 50, pollution: 90, energy: 30, greenCover: 20, happiness: 40, funds: 2000
  });

  const [missions, setMissions] = useState(levelsConfig[1].missions);
  const [cityMap, setCityMap] = useState(levelsConfig[1].initialMap);
  const [chatLog, setChatLog] = useState([
    { sender: 'AI', text: 'Welcome to Level 1: Paithan. Review your tasks to solve the town\'s climate issues.' }
  ]);

  const [popup, setPopup] = useState(null); // { title, problem, solutionText }

  const addChatMessage = (msg) => {
    setChatLog(prev => [...prev, { sender: 'System', text: msg }]);
  };

  const advanceLevel = (nextLevel) => {
    if (levelsConfig[nextLevel]) {
      setLevel(nextLevel);
      setMissions(levelsConfig[nextLevel].missions);
      setCityMap(levelsConfig[nextLevel].initialMap);
      setResources(prev => ({ ...prev, funds: prev.funds + 2000 }));
      addChatMessage(`Advanced to Level ${nextLevel}: ${levelsConfig[nextLevel].name}!`);
    } else {
      setPopup({
        title: 'Simulation Complete!',
        problem: 'You have solved the greatest climate challenges across the tiers of urban development.',
        solutionText: 'Thank you for playing the HCI Climate platform.'
      });
    }
  };

  const checkLevelAdvancement = (updatedMissions) => {
    const allCompleted = updatedMissions.every(m => m.completed);
    if (allCompleted) {
      setTimeout(() => advanceLevel(level + 1), 3000);
    }
  };

  const buildSolution = (solId) => {
    if (!selectedTile) {
      addChatMessage('Select a tile on the map first.');
      return;
    }
    const solConfig = levelsConfig[level].solutions.find(s => s.id === solId);
    if (!solConfig) return;

    if (resources.funds < solConfig.cost) {
      addChatMessage('Not enough funds!');
      return;
    }

    const { x, y } = selectedTile;
    const targetTileValue = cityMap[x][y];

    // Check if target is valid
    if (!solConfig.validTargets.includes(targetTileValue)) {
      addChatMessage(`Cannot build ${solConfig.name} on this tile. Required tile type: ${solConfig.targetDesc}`);
      return;
    }

    // Process Build
    setResources(prev => ({ 
      ...prev, 
      funds: prev.funds - solConfig.cost,
      water: Math.min(100, prev.water + (solConfig.impact.water || 0)),
      pollution: Math.max(0, prev.pollution + (solConfig.impact.pollution || 0)),
      energy: Math.min(100, prev.energy + (solConfig.impact.energy || 0)),
      greenCover: Math.min(100, prev.greenCover + (solConfig.impact.greenCover || 0)),
      happiness: Math.min(100, prev.happiness + (solConfig.impact.happiness || 0)),
    }));
      
    const newMap = [...cityMap];
    newMap[x][y] = solConfig.outputState;
    setCityMap(newMap);
    setSelectedTile(null);
    addChatMessage(`Constructed: ${solConfig.name}!`);

    // Complete Mission
    const updatedMissions = missions.map(m => {
      if (!m.completed && m.solId === solId) {
        setResources(prev => ({ ...prev, funds: prev.funds + m.reward }));
        setPopup({
          title: `Mission Accomplished: ${m.title}`,
          problem: m.problemDetails,
          solutionText: m.solutionDetails
        });
        return { ...m, completed: true };
      }
      return m;
    });
    setMissions(updatedMissions);
    checkLevelAdvancement(updatedMissions);
  };

  const aiTradeOffWarning = (solId) => {
    const solConfig = levelsConfig[level].solutions.find(s => s.id === solId);
    if (solConfig?.aiTradeoff) {
      setChatLog(prev => [...prev.slice(-10), { sender: 'AI Guide', text: solConfig.aiTradeoff }]); // keep chat log short
    }
  };

  return (
    <GameStateContext.Provider value={{
      level, 
      currentLevelConfig: levelsConfig[level],
      resources, 
      missions, 
      chatLog, 
      cityMap,
      selectedTile,
      setSelectedTile,
      buildSolution,
      addChatMessage,
      aiTradeOffWarning,
      popup,
      setPopup
    }}>
      {children}
    </GameStateContext.Provider>
  );
};
