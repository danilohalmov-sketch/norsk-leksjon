import React, { useState } from 'react';
import './Game.css';

function Game() {
  const questions = [
    {
      question: 'Як сказати "Я хочу кофе" на норвезькій?',
      options: ['Jeg vil ha kaffe', 'Jeg spiser kaffe', 'Jeg går kaffe'],
      answer: 'Jeg vil ha kaffe',
    },
    {
      question: 'Як сказати "Сколько это стоит?" на норвезькій?',
      options: ['Hvor mye koster det?', 'Hva er det?', 'Hvordan går det?'],
      answer: 'Hvor mye koster det?',
    },
    {
      question: 'Як сказати "Спасибо за еду" на норвезькій?',
      options: ['Takk for maten', 'Takk for kaffe', 'Takk for alt'],
      answer: 'Takk for maten',
    },
    {
      question: 'Як сказати "Можно меню?" на норвезькій?',
      options: ['Kan jeg få menyen?', 'Hva er menyen?', 'Hvor er menyen?'],
      answer: 'Kan jeg få menyen?',
    },
    {
      question: 'Як сказати "Привет, как дела?" на норвезькій?',
      options: ['Hei! Hvordan går det?', 'Hallo! Hva er det?', 'Hi! How are you?'],
      answer: 'Hei! Hvordan går det?',
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  const handleAnswer = (option) => {
    if (answered) return;
    
    setSelected(option);
    setAnswered(true);
    
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      handleRestart();
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
  };

  const question = questions[currentQuestion];
  const isLast = currentQuestion === questions.length - 1;

  return (
    <div className="game">
      <h2>🎮 Мини-игра</h2>
      
      <div className="game-container">
        <div className="progress-bar">
          <div className="progress" style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
        </div>
        <p className="progress-text">Питання {currentQuestion + 1} з {questions.length}</p>

        <div className="question-box">
          <h3>{question.question}</h3>
        </div>

        <div className="options">
          {question.options.map((option, index) => {
            let className = 'option-btn';
            
            if (answered) {
              if (option === question.answer) {
                className += ' correct';
              } else if (option === selected && option !== question.answer) {
                className += ' incorrect';
              }
            }

            return (
              <button
                key={index}
                className={className}
                onClick={() => handleAnswer(option)}
                disabled={answered}
              >
                {option}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="result">
            <p className="result-text">
              {selected === question.answer ? '✅ Правильно!' : '❌ Неправильно!'}
            </p>
            <button className="next-btn" onClick={handleNext}>
              {isLast ? 'Заново' : 'Далі'}
            </button>
          </div>
        )}

        <div className="score-box">
          <h4>Рахунок: {score}/{questions.length}</h4>
        </div>
      </div>
    </div>
  );
}

export default Game;
