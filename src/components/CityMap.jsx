import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sky, Environment, ContactShadows } from '@react-three/drei';
import { InteractivePlots, SceneryEnvironment } from './models/CityBlocks';
import { useGameState } from '../context/GameStateContext';
import './CityMap.css';

export default function ThreeCityMap() {
  const { setSelectedTile } = useGameState();

  return (
    <div className="map-environment">
      <Canvas shadows camera={{ position: [0, 50, 60], fov: 45 }} onPointerMissed={() => setSelectedTile(null)}>
        {/* Atmosphere */}
        <Sky sunPosition={[100, 20, 100]} turbidity={0.1} rayleigh={0.5} />
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[50, 100, 50]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={2048}
        />
        
        {/* Core Game Environment */}
        <group position={[0, -1, 0]}>
          <InteractivePlots />
          <SceneryEnvironment />
        </group>

        {/* Soft shadow base */}
        <ContactShadows position={[0, -0.9, 0]} opacity={0.5} scale={150} blur={2} far={10} />

        {/* Controls */}
        <OrbitControls 
          maxPolarAngle={Math.PI / 2.1} 
          minDistance={20} 
          maxDistance={150} 
          makeDefault 
        />
      </Canvas>
    </div>
  );
}
