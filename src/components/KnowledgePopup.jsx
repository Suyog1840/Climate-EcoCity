import React from 'react';
import { useGameState } from '../context/GameStateContext';

export default function KnowledgePopup() {
  const { popup, setPopup } = useGameState();

  if (!popup) return null;

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(10px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100
    }}>
      <div style={{
        background: 'rgba(30, 41, 59, 1)', padding: '2rem', borderRadius: '16px',
        maxWidth: '500px', width: '90%', border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)', textAlign: 'center'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎓</div>
        <h2 style={{ color: '#10b981', margin: '0 0 1rem 0', fontSize: '1.5rem' }}>{popup.title}</h2>
        
        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', textAlign: 'left' }}>
          <strong style={{ color: '#f87171' }}>The Problem:</strong>
          <p style={{ margin: '0.5rem 0', fontSize: '0.9rem', color: '#cbd5e1' }}>{popup.problem}</p>
        </div>

        <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'left' }}>
          <strong style={{ color: '#34d399' }}>The Solution:</strong>
          <p style={{ margin: '0.5rem 0', fontSize: '0.9rem', color: '#cbd5e1' }}>{popup.solutionText}</p>
        </div>

        <button 
          onClick={() => setPopup(null)}
          style={{
            background: '#2563eb', color: 'white', padding: '0.75rem 2rem',
            border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer'
          }}
        >
          Continue Simulation
        </button>
      </div>
    </div>
  );
}
