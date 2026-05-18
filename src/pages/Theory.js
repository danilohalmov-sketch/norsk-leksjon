import React from 'react';
import './Theory.css';

function Theory() {
  const vocabulary = [
    { word: 'kaffe', translation: 'кофе', emoji: '☕' },
    { word: 'kake', translation: 'торт', emoji: '🍰' },
    { word: 'brus', translation: 'газировка', emoji: '🥤' },
    { word: 'venn', translation: 'друг', emoji: '👫' },
    { word: 'bord', translation: 'стол', emoji: '🪑' },
    { word: 'betale', translation: 'платить', emoji: '💳' },
    { word: 'spise', translation: 'есть', emoji: '🍽️' },
    { word: 'drikke', translation: 'пить', emoji: '🥛' },
  ];

  return (
    <div className="theory">
      <h2>📚 Теория</h2>
      <p className="theory-intro">
        Когда друзья идут в кафе, они говорят о еде, напитках, планах и повседневной жизни.
      </p>
      
      <div className="vocabulary-grid">
        {vocabulary.map((item, index) => (
          <div key={index} className="vocab-card">
            <span className="emoji">{item.emoji}</span>
            <h3>{item.word}</h3>
            <p>{item.translation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Theory;
