import React, { useState } from 'react';
import './App.css';
import Theory from './pages/Theory';
import Phrases from './pages/Phrases';
import Game from './pages/Game';

function App() {
  const [currentPage, setCurrentPage] = useState('theory');

  return (
    <div className="App">
      <header className="header">
        <h1>☕ Norsk Leksjon</h1>
        <nav className="nav">
          <button 
            className={currentPage === 'theory' ? 'active' : ''}
            onClick={() => setCurrentPage('theory')}
          >
            📚 Теория
          </button>
          <button 
            className={currentPage === 'phrases' ? 'active' : ''}
            onClick={() => setCurrentPage('phrases')}
          >
            🗣️ Фразы
          </button>
          <button 
            className={currentPage === 'game' ? 'active' : ''}
            onClick={() => setCurrentPage('game')}
          >
            🎮 Игра
          </button>
        </nav>
      </header>

      <main className="main">
        {currentPage === 'theory' && <Theory />}
        {currentPage === 'phrases' && <Phrases />}
        {currentPage === 'game' && <Game />}
      </main>
    </div>
  );
}

export default App;
