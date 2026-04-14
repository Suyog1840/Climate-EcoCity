import React, { useMemo } from 'react';
import { useGameState } from '../../context/GameStateContext';

function DecorTree({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.3, 1]} />
        <meshStandardMaterial color="#78350f" />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[1, 7, 7]} />
        <meshStandardMaterial color="#15803d" />
      </mesh>
      <mesh position={[0.5, 2, 0.5]} scale={0.6} castShadow>
        <sphereGeometry args={[1, 7, 7]} />
        <meshStandardMaterial color="#16a34a" />
      </mesh>
    </group>
  );
}

// Generates decorative backdrop buildings
export function SceneryEnvironment() {
  const buildings = useMemo(() => {
    const list = [];
    for (let i = 0; i < 60; i++) {
       const angle = Math.random() * Math.PI * 2;
       const radius = 60 + Math.random() * 80;
       const x = Math.cos(angle) * radius;
       const z = Math.sin(angle) * radius;
       const h = 5 + Math.random() * 40;
       const w = 3 + Math.random() * 8;
       const d = 3 + Math.random() * 8;
       list.push({ x, z, w, h, d, color: Math.random() > 0.5 ? '#cbd5e1' : '#fbcfe8' });
    }
    return list;
  }, []);

  return (
    <group>
      {buildings.map((b, idx) => (
        <mesh key={idx} position={[b.x, b.h/2, b.z]} castShadow receiveShadow>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial color={b.color} opacity={b.h > 30 ? 0.8 : 1} transparent={b.h > 30} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI/2, 0, 0]} receiveShadow position={[0, -0.1, 0]}>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial color="#14532d" />
      </mesh>
    </group>
  );
}

// Helper Mesh functions
const HouseModel = () => (
  <group>
    <mesh position={[0, 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[6, 4, 6]} />
      <meshStandardMaterial color="#fbcfe8" />
    </mesh>
    <mesh position={[2, 4.5, -2]} castShadow>
      <cylinderGeometry args={[0.5, 0.5, 1]} />
      <meshStandardMaterial color="#1f2937" />
    </mesh>
  </group>
);

const FactoryModel = () => (
  <group>
    <mesh position={[0, 3, 0]} castShadow receiveShadow>
      <boxGeometry args={[8, 6, 8]} />
      <meshStandardMaterial color="#991b1b" />
    </mesh>
    <mesh position={[0, 8, 2]} castShadow>
      <cylinderGeometry args={[0.5, 0.8, 6]} />
      <meshStandardMaterial color="#450a0a" />
    </mesh>
  </group>
);

export function InteractivePlots() {
  const { cityMap, selectedTile, setSelectedTile } = useGameState();

  const GRID_SIZE = 12;

  const renderPlotObject = (type, x, y) => {
    switch(type) {
      case 1:
        return <HouseModel />;
      case 2:
        return <FactoryModel />;
      case 3:
        return (
          <group>
             <DecorTree position={[-2, 0, 2]} />
             <DecorTree position={[2, 0, -1]} />
             <DecorTree position={[0, 0, -3]} />
          </group>
        );
      case 4:
        return (
          <group>
             <mesh position={[-2, 0.5, 0]} rotation={[-0.5, 0, 0]} castShadow>
               <boxGeometry args={[3, 0.2, 4]} />
               <meshStandardMaterial color="#1e3a8a" />
             </mesh>
             <mesh position={[2, 0.5, 0]} rotation={[-0.5, 0, 0]} castShadow>
               <boxGeometry args={[3, 0.2, 4]} />
               <meshStandardMaterial color="#1e3a8a" />
             </mesh>
          </group>
        );
      case 5: // Dirty River
        return (
          <mesh position={[0, 0.1, 0]} receiveShadow>
            <boxGeometry args={[10, 0.2, 10]} />
            <meshPhysicalMaterial color="#8b5a2b" transmission={0.9} ior={1.33} transparent opacity={0.8} />
          </mesh>
        );
      case 11: // House with Rainwater Harvesting
        return (
          <group>
            <HouseModel />
            {/* Small blue cistern tank on roof */}
            <mesh position={[-2, 4.5, 2]} castShadow>
               <cylinderGeometry args={[0.6, 0.6, 1.2]} />
               <meshStandardMaterial color="#0ea5e9" />
            </mesh>
            {/* Pipe down */}
            <mesh position={[-3.1, 2, 2]} castShadow>
               <cylinderGeometry args={[0.1, 0.1, 4]} />
               <meshStandardMaterial color="#0ea5e9" />
            </mesh>
          </group>
        );
      case 12: // Compost pits
        return (
          <group>
            <mesh position={[-1, 0.5, 0]} castShadow>
               <boxGeometry args={[3, 1, 3]} />
               <meshStandardMaterial color="#78350f" />
            </mesh>
            <mesh position={[2, 0.5, 1]} castShadow>
               <boxGeometry args={[2, 1, 2]} />
               <meshStandardMaterial color="#84cc16" />
            </mesh>
          </group>
        );
      case 13: // Upgraded Drainage (House context usually, or Road)
        return (
          <group>
            {/* We will just assume it's next to a house or road. Let's render a house with a huge glowing grate in front. */}
            <mesh position={[0, 0.1, 3]}>
               <boxGeometry args={[4, 0.1, 2]} />
               <meshStandardMaterial color="#1e293b" emissive="#38bdf8" emissiveIntensity={0.5} />
            </mesh>
          </group>
        );
      case 14: // House with Solar
        return (
          <group>
            <HouseModel />
            <mesh position={[0, 4.2, 0]} rotation={[-0.2, 0, 0]} castShadow>
               <boxGeometry args={[5, 0.1, 3]} />
               <meshStandardMaterial color="#1e3a8a" emissive="#3b82f6" emissiveIntensity={0.2} />
            </mesh>
          </group>
        );
      case 15: // Smart Traffic Sys
      case 23: // AI Traffic
        return (
          <group>
            {/* Pole */}
            <mesh position={[0, 3, 0]} castShadow>
               <cylinderGeometry args={[0.2, 0.2, 6]} />
               <meshStandardMaterial color="#64748b" />
            </mesh>
            {/* Lights */}
            <mesh position={[0, 5, 0]}>
               <boxGeometry args={[1, 2, 1]} />
               <meshStandardMaterial color="#334155" />
            </mesh>
            <pointLight position={[0, 5, 0]} color="#10b981" intensity={2} distance={10} />
            <mesh position={[0, 6, 0]}>
               <sphereGeometry args={[0.3]} />
               <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={2} />
            </mesh>
          </group>
        );
      case 16: // Regulated Industry (Filters)
        return (
          <group>
            <FactoryModel />
            {/* Filter module glow on chimney */}
            <mesh position={[0, 8, 2]}>
               <cylinderGeometry args={[0.8, 0.8, 1]} />
               <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1} transparent opacity={0.8} />
            </mesh>
          </group>
        );
      case 17: // Waste Segregation
      case 22: // E-Waste Plant
        return (
          <group>
            <mesh position={[-2, 1.5, 0]} castShadow>
               <boxGeometry args={[3, 3, 3]} />
               <meshStandardMaterial color="#3b82f6" />
            </mesh>
            <mesh position={[2, 1.5, 0]} castShadow>
               <boxGeometry args={[3, 3, 3]} />
               <meshStandardMaterial color="#10b981" />
            </mesh>
            <mesh position={[0, 1.5, -2]} castShadow>
               <boxGeometry args={[3, 3, 3]} />
               <meshStandardMaterial color="#f59e0b" />
            </mesh>
          </group>
        );
      case 18: // EV Charging
        return (
          <group>
            <mesh position={[-1, 1, 0]} castShadow>
               <boxGeometry args={[1, 2, 1]} />
               <meshStandardMaterial color="#10b981" emissive="#34d399" emissiveIntensity={0.5} />
            </mesh>
            <mesh position={[1, 1, 0]} castShadow>
               <boxGeometry args={[1, 2, 1]} />
               <meshStandardMaterial color="#10b981" emissive="#34d399" emissiveIntensity={0.5} />
            </mesh>
          </group>
        );
      case 19: // Metro
        return (
          <group>
            <mesh position={[0, 2, 0]} castShadow>
               <boxGeometry args={[12, 4, 3]} />
               <meshStandardMaterial color="#e2e8f0" />
            </mesh>
            <mesh position={[0, 4.5, 0]}>
               <boxGeometry args={[12, 1, 4]} />
               <meshStandardMaterial color="#3b82f6" />
            </mesh>
            <pointLight position={[0, 5, 0]} color="#60a5fa" intensity={2} distance={20} />
          </group>
        );
      case 20: // Clean River
        return (
          <mesh position={[0, 0.1, 0]} receiveShadow>
            <boxGeometry args={[10, 0.2, 10]} />
            <meshPhysicalMaterial color="#38bdf8" transmission={0.9} ior={1.33} transparent />
          </mesh>
        );
      case 21: // Smart Grid (Wind Turbines stylization)
        return (
          <group>
            <mesh position={[0, 5, 0]} castShadow>
               <cylinderGeometry args={[0.2, 0.5, 10]} />
               <meshStandardMaterial color="#f8fafc" />
            </mesh>
            <mesh position={[0, 10, 0]} rotation={[0, 0, 0]}>
               {/* Blades */}
               <boxGeometry args={[8, 0.2, 0.2]} />
               <meshStandardMaterial color="#f8fafc" />
            </mesh>
            <mesh position={[0, 10, 0]} rotation={[0, 0, Math.PI/2]}>
               <boxGeometry args={[8, 0.2, 0.2]} />
               <meshStandardMaterial color="#f8fafc" />
            </mesh>
          </group>
        );
      default: return null;
    }
  };

  const calculatePosition = (x, y) => {
    const xOffset = x * GRID_SIZE - (cityMap.length * GRID_SIZE) / 2;
    const zOffset = y * GRID_SIZE - (cityMap[0].length * GRID_SIZE) / 2;
    return [xOffset, 0, zOffset];
  };

  return (
    <group>
      {cityMap.map((row, x) => 
        row.map((val, y) => {
           const pos = calculatePosition(x, y);
           const isSelected = selectedTile?.x === x && selectedTile?.y === y;
           const isSelectable = val !== 20; // Example: can't select clean river

           return (
             <group key={`${x}-${y}`} position={pos}>
                {/* Visual Base padding for interaction */}
                <mesh 
                  position={[0, 0.05, 0]} 
                  receiveShadow 
                  onClick={(e) => {
                    e.stopPropagation();
                    if(isSelectable) setSelectedTile({ x, y });
                    else setSelectedTile(null);
                  }}
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    document.body.style.cursor = isSelectable ? 'pointer' : 'default';
                  }}
                  onPointerOut={(e) => {
                    e.stopPropagation();
                    document.body.style.cursor = 'auto';
                  }}
                >
                  <boxGeometry args={[10, 0.1, 10]} />
                  <meshStandardMaterial color={isSelected ? '#10b981' : val === 0 ? '#4ade80' : '#64748b'} emissive={isSelected ? '#10b981' : '#000'} emissiveIntensity={isSelected ? 0.5 : 0} />
                </mesh>

                {/* Sub-models */}
                {renderPlotObject(val, x, y)}
             </group>
           )
        })
      )}
    </group>
  );
}
