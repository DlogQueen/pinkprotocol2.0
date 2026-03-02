import React, { useState } from 'react';
import './SimulatedMistress.css';

const SimulatedMistress: React.FC = () => {
  const [messages, setMessages] = useState([
    { from: 'mistress', text: 'Welcome, little one. I am Mistress Xenia, your guide on this journey. What is your deepest desire?' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() === '') return;
    const newMessages = [...messages, { from: 'user', text: input }];
    // Simulated response
    setTimeout(() => {
      setMessages([...newMessages, { from: 'mistress', text: 'An interesting desire. Tell me more...' }]);
    }, 1500);
    setMessages(newMessages);
    setInput('');
  };

  return (
    <div className="simulated-mistress-container">
      <h2>Your AI Guide: Mistress Xenia</h2>
      <div className="chat-box">
        {messages.map((msg, index) => (
          <div key={index} className={`chat-message ${msg.from}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chat-input-container">
        <input
          type="text"
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Share your thoughts..."
        />
        <button onClick={handleSend} className="send-button">Send</button>
      </div>
    </div>
  );
};

export default SimulatedMistress;
