import React from 'react';
import './Phrases.css';

function Phrases() {
  const phrases = [
    { norwegian: 'Hei! Hvordan går det?', russian: 'Привет! Как дела?' },
    { norwegian: 'Jeg vil ha en kaffe.', russian: 'Я хочу кофе.' },
    { norwegian: 'Kan jeg få menyen?', russian: 'Можно меню?' },
    { norwegian: 'Hvor mye koster det?', russian: 'Сколько это стоит?' },
    { norwegian: 'Takk for maten!', russian: 'Спасибо за еду!' },
    { norwegian: 'En kaffe, takk.', russian: 'Кофе, пожалуйста.' },
  ];

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'nb-NO';
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="phrases">
      <h2>🗣️ Полезные фразы</h2>
      <p className="phrases-intro">Нажмите кнопку, чтобы услышать произношение</p>
      
      <div className="phrases-list">
        {phrases.map((phrase, index) => (
          <div key={index} className="phrase-card">
            <div className="phrase-content">
              <h3>{phrase.norwegian}</h3>
              <p>{phrase.russian}</p>
            </div>
            <button 
              className="speak-btn"
              onClick={() => speak(phrase.norwegian)}
            >
              🔊 Слушать
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Phrases;
