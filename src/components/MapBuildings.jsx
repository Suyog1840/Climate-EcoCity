import React from 'react';

// Indian city themed components

export const GrassTile = () => (
  <svg width="120" height="70" viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">
    {/* Base grass */}
    <path d="M60 0 L120 30 L60 60 L0 30 Z" fill="#4ade80" stroke="#22c55e" strokeWidth="1" />
    <path d="M60 60 L120 30 L120 35 L60 65 L0 35 L0 30 Z" fill="#16a34a" />
    {/* Subtle dirt patches / textures typical of Indian rural/semi-urban terrain */}
    <path d="M50 15 L70 25 L65 35 L40 25 Z" fill="#a3e635" opacity="0.6"/>
    <path d="M70 45 L90 35 L80 25 L60 35 Z" fill="#84cc16" opacity="0.5"/>
  </svg>
);

export const EmptyTile = ({ hovered, selected }) => (
  <svg width="120" height="70" viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
    <path d="M60 0 L120 30 L60 60 L0 30 Z" fill={selected ? "rgba(16,185,129,0.4)" : hovered ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.1)"} stroke={selected ? "#10b981" : hovered ? "#fff" : "rgba(255,255,255,0.3)"} strokeWidth={selected ? "3" : "2"} />
    {(hovered || selected) && <polygon points="60,20 70,30 60,40 50,30" fill="rgba(255, 255, 255, 0.5)" className={selected ? 'animate-pulse' : ''} />}
  </svg>
);

export const TownHall = () => (
  <svg width="120" height="150" viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible', transform: 'translateY(-60px)' }}>
    {/* Indian style apartment building: multi-story, flat roof, bright colors, water tank */}
    
    {/* Ground Floor Base */}
    <path d="M60 60 L100 80 L60 100 L20 80 Z" fill="#e2e8f0" />
    {/* Walls Left (Shadow) */}
    <path d="M20 80 L60 100 L60 130 L20 110 Z" fill="#9ca3af" />
    {/* Walls Right (Lit) */}
    <path d="M100 80 L60 100 L60 130 L100 110 Z" fill="#d1d5db" />

    {/* First Floor (Bright pastel pink/orange) */}
    <path d="M60 40 L95 57 L60 75 L25 57 Z" fill="#fbcfe8" />
    <path d="M25 57 L60 75 L60 100 L25 82 Z" fill="#f472b6" />
    <path d="M95 57 L60 75 L60 100 L95 82 Z" fill="#f9a8d4" />
    
    {/* Windows */}
    <path d="M35 70 L45 75 L45 85 L35 80 Z" fill="#1e293b" />
    <path d="M75 70 L85 65 L85 75 L75 80 Z" fill="#1e293b" />

    {/* Terrace Parapet Wall */}
    <path d="M25 52 L60 70 L60 75 L25 57 Z" fill="#ec4899" />
    <path d="M95 52 L60 70 L60 75 L95 57 Z" fill="#fbcfe8" />

    {/* Black Sintex Water Tank on roof */}
    <g transform="translate(60, 45)">
      {/* Tank body */}
      <path d="M-5 -2 L5 -7 L5 5 L-5 10 Z" fill="#1f2937" />
      <path d="M5 -7 L15 -2 L15 10 L5 5 Z" fill="#374151" />
      <path d="M-5 -2 L5 3 L15 -2 L5 -7 Z" fill="#111827" />
      {/* Tank lid */}
      <circle cx="5" cy="-2" r="3" fill="#000" />
    </g>

    {/* Dish TV Antenna */}
    <g transform="translate(45, 50)">
      <ellipse cx="0" cy="0" rx="6" ry="3" fill="#cbd5e1" transform="rotate(-30)" />
      <path d="M0 0 L2 -5" stroke="#94a3b8" strokeWidth="1" />
    </g>
  </svg>
);

export const IndustryBuilding = () => (
  <svg width="120" height="150" viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible', transform: 'translateY(-50px)' }}>
    {/* Classic Red Brick Factory common in industrial zones */}
    <path d="M60 60 L90 75 L60 90 L30 75 Z" fill="#991b1b" />
    <path d="M30 75 L60 90 L60 120 L30 105 Z" fill="#7f1d1d" />
    <path d="M90 75 L60 90 L60 120 L90 105 Z" fill="#b91c1c" />
    {/* Tin Roof */}
    <path d="M60 50 L90 65 L60 80 L30 65 Z" fill="#9ca3af" />
    <path d="M30 65 L60 80 L60 85 L30 70 Z" fill="#6b7280" />
    <path d="M90 65 L60 80 L60 85 L90 70 Z" fill="#d1d5db" />
    {/* Exposed Brick Chimney */}
    <path d="M70 30 L85 37 L70 45 L55 37 Z" fill="#7f1d1d" />
    <path d="M55 37 L70 45 L70 70 L55 62 Z" fill="#450a0a" />
    <path d="M85 37 L70 45 L70 70 L85 62 Z" fill="#991b1b" />
    {/* Smoke */}
    <circle cx="70" cy="15" r="10" fill="rgba(100,116,139,0.6)" className="animate-float" />
    <circle cx="80" cy="5" r="15" fill="rgba(71,85,105,0.4)" style={{animation: 'float 3s infinite delay-1s'}} />
  </svg>
);

export const ParkTile = () => (
  <svg width="120" height="110" viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible', transform: 'translateY(-20px)' }}>
    <path d="M60 30 L110 55 L60 80 L10 55 Z" fill="#84cc16" />
    <g transform="translate(60, 45)">
      {/* Banyan / Neem Trees */}
      <circle cx="-15" cy="-10" r="18" fill="#15803d" />
      <circle cx="-15" cy="-15" r="14" fill="#22c55e" />
      <path d="M-17 4 L-13 4 L-13 15 L-17 15 Z" fill="#78350f" />
      <circle cx="15" cy="5" r="22" fill="#14532d" />
      <circle cx="15" cy="0" r="16" fill="#16a34a" />
      <path d="M13 18 L17 18 L17 30 L13 30 Z" fill="#78350f" />
    </g>
  </svg>
);

export const SolarTile = () => (
  <svg width="120" height="90" viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible', transform: 'translateY(-10px)' }}>
    <path d="M60 20 L110 45 L60 70 L10 45 Z" fill="#e2e8f0" />
    <path d="M10 45 L60 70 L60 75 L10 50 Z" fill="#94a3b8" />
    <g transform="translate(60, 42)">
      <path d="M-35 0 L-5 15 L-5 0 L-35 -15 Z" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="0.5"/>
      <path d="M-5 15 L-5 25 L-5 15 Z" stroke="#334155" strokeWidth="2" />
      <path d="M5 -5 L35 10 L35 -5 L5 -20 Z" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="0.5"/>
      <path d="M35 10 L35 20 L35 10 Z" stroke="#334155" strokeWidth="2" />
    </g>
  </svg>
);

export const WaterTile = () => (
  <svg width="120" height="70" viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 0 L120 30 L60 60 L0 30 Z" fill="#0ea5e9" className="animate-pulse" />
    <path d="M60 60 L120 30 L120 35 L60 65 L0 35 L0 30 Z" fill="#0284c7" />
    <path d="M40 25 Q 60 30 80 20 T 100 35" stroke="#38bdf8" strokeWidth="1" fill="none" opacity="0.6"/>
  </svg>
);

export const WaterTreatmentTile = () => (
  <svg width="120" height="90" viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible', transform: 'translateY(-10px)' }}>
    <path d="M60 20 L110 45 L60 70 L10 45 Z" fill="#cbd5e1" />
    <path d="M10 45 L60 70 L60 75 L10 50 Z" fill="#94a3b8" />
    <path d="M60 30 L95 47 L60 65 L25 47 Z" fill="#38bdf8" />
    <path d="M60 35 L85 47 L60 60 L35 47 Z" fill="#7dd3fc" className="animate-pulse" />
    <path d="M20 35 L40 45 L40 30 L20 20 Z" fill="#64748b" />
    <path d="M40 45 L60 35 L60 20 L40 30 Z" fill="#475569" />
    <path d="M20 20 L40 30 L60 20 L40 10 Z" fill="#94a3b8" />
  </svg>
);

export const TransitTile = () => (
  <svg width="120" height="90" viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible', transform: 'translateY(-10px)' }}>
    <path d="M60 20 L110 45 L60 70 L10 45 Z" fill="#94a3b8" />
    <path d="M10 45 L60 70 L60 75 L10 50 Z" fill="#64748b" />
    <path d="M40 30 L100 60 L80 70 L20 40 Z" fill="#334155" />
    <path d="M30 35 L90 65" stroke="#facc15" strokeWidth="2" strokeDasharray="4,4"/>
    <g transform="translate(45, 25)">
      <path d="M-10 15 L20 30 L20 20 L-10 5 Z" fill="#10b981" />
      <path d="M-5 13 L15 23 L15 17 L-5 7 Z" fill="#e2e8f0" />
      <path d="M20 30 L30 25 L30 15 L20 20 Z" fill="#047857" />
      <path d="M22 28 L28 25 L28 17 L22 20 Z" fill="#e2e8f0" />
      <path d="M-10 5 L20 20 L30 15 L0 0 Z" fill="#34d399" />
    </g>
  </svg>
);
