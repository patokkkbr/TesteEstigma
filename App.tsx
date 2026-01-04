import React, { useState } from 'react';
import { QuizState, Answer } from './types';
import { SHUFFLED_QUESTIONS } from './constants';
import { Intro } from './components/Intro';
import { Quiz } from './components/Quiz';
import { Result } from './components/Result';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<QuizState>('INTRO');
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const startQuiz = () => {
    setGameState('QUIZ');
    setAnswers({});
  };

  const completeQuiz = (finalAnswers: Record<number, number>) => {
    setAnswers(finalAnswers);
    setGameState('RESULT');
  };

  const restart = () => {
    setGameState('INTRO');
    setAnswers({});
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-blood-900 selection:text-white overflow-x-hidden relative">
      {/* Ambient Background Noise/Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}></div>
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_100%)]"></div>

      <main className="relative z-10">
        {gameState === 'INTRO' && <Intro onStart={startQuiz} />}
        {gameState === 'QUIZ' && <Quiz questions={SHUFFLED_QUESTIONS} onComplete={completeQuiz} />}
        {gameState === 'RESULT' && <Result answers={answers} questions={SHUFFLED_QUESTIONS} onRestart={restart} />}
      </main>
    </div>
  );
};

export default App;
