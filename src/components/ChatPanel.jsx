import { useGameState } from '../context/GameStateContext';
import './ChatPanel.css';
import { useRef, useEffect } from 'react';

export default function ChatPanel() {
  const { chatLog } = useGameState();
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog]);

  return (
    <div className="chat-panel glass-panel animate-slide-in-right">
      <div className="chat-header">
        <div className="ai-avatar">🤖</div>
        <div className="ai-info">
          <h3>Climate AI Guide</h3>
          <span className="ai-status">Online</span>
        </div>
      </div>
      
      <div className="chat-messages">
        {chatLog.map((msg, idx) => (
          <div key={idx} className={`message ${msg.sender === 'AI' ? 'msg-ai' : 'msg-sys'}`}>
            <span className="msg-sender">{msg.sender}</span>
            <p className="msg-text">{msg.text}</p>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
    </div>
  );
}
