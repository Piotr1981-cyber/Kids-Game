
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';
import { sounds } from '../App';

const PATTERN_ELEMENTS = ['🎈', '🍭', '🍦', '🍩', '🍪', '🍰', '🍎', '🍓', '🐱', '🐶', '🚗', '🚀', '🌈', '☀️', '🌙', '⭐'];

type GameState = 'playing' | 'finished';

const PatternGame: React.FC<GameProps> = ({ lang, onComplete, onExit }) => {
  const [gameState, setGameState] = useState<GameState>('playing');
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentRound, setCurrentRound] = useState(1);
  const [pattern, setPattern] = useState<string[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const t = UI_STRINGS[lang];
  const roundsPerLevel = 3;
  const totalLevels = 3;

  useEffect(() => {
    if (gameState === 'playing') generatePattern();
  }, [currentLevel, currentRound, gameState]);

  const generatePattern = () => {
    const items = [...PATTERN_ELEMENTS].sort(() => Math.random() - 0.5);
    const a = items[0], b = items[1], c = items[2];
    let p: string[] = [], correct = '';
    if (currentLevel === 1) { p = [a, b, a, b]; correct = a; }
    else if (currentLevel === 2) { p = [a, a, b, a, a]; correct = b; }
    else { p = [a, b, c, a, b]; correct = c; }
    setPattern(p);
    setCorrectAnswer(correct);
    const opts = [correct];
    while (opts.length < 4) {
      const rand = PATTERN_ELEMENTS[Math.floor(Math.random() * PATTERN_ELEMENTS.length)];
      if (!opts.includes(rand)) opts.push(rand);
    }
    setOptions(opts.sort(() => Math.random() - 0.5));
    setIsCorrect(null);
  };

  const handleChoice = (emoji: string) => {
    if (isCorrect !== null) return;
    if (emoji === correctAnswer) {
      sounds.correct();
      setIsCorrect(true);
      setTimeout(() => {
        if (currentRound < roundsPerLevel) setCurrentRound(r => r + 1);
        else if (currentLevel < totalLevels) { setCurrentLevel(l => l + 1); setCurrentRound(1); }
        else { setGameState('finished'); onComplete(); }
      }, 1200);
    } else {
      sounds.wrong();
      setIsCorrect(false);
      setTimeout(() => setIsCorrect(null), 800);
    }
  };

  if (gameState === 'finished') {
    return (
      <div className="flex flex-col items-center justify-center p-4 animate-fadeIn text-center w-full">
        <div className="text-7xl mb-4 animate-bounce">🏆</div>
        <h2 className="text-3xl font-kids text-orange-500 mb-6">{lang === 'pl' ? 'MISTRZ LOGIKI!' : 'LOGIC MASTER!'}</h2>
        <div className="flex gap-4">
          <button onClick={() => { sounds.click(); setCurrentLevel(1); setCurrentRound(1); setGameState('playing'); }} className="bg-orange-500 text-white font-kids px-6 py-2.5 rounded-full shadow-lg">
            {t.playAgain}
          </button>
          <button onClick={onExit} className="bg-slate-200 text-slate-700 font-kids px-6 py-2.5 rounded-full">
            {t.backToMenu}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-full w-full justify-center gap-2 p-2 overflow-hidden">
      <div className="flex justify-between w-full max-w-lg font-kids text-xs sm:text-sm shrink-0">
        <span className="text-orange-500">{t.level} {currentLevel}</span>
        <span className="text-slate-300">{currentRound}/3</span>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 p-4 sm:p-6 bg-orange-50 rounded-3xl border-2 border-dashed border-orange-200 w-full max-w-xl shrink-0">
        {pattern.map((emoji, i) => (
          <div key={i} className="text-4xl sm:text-6xl animate-float" style={{ animationDelay: `${i * 0.1}s` }}>{emoji}</div>
        ))}
        <div className={`w-12 h-12 sm:w-20 sm:h-20 flex items-center justify-center text-3xl sm:text-5xl border-2 rounded-xl bg-white ${isCorrect === true ? 'border-green-400 text-green-500' : 'border-orange-200 text-orange-100'}`}>
          {isCorrect === true ? correctAnswer : '?'}
        </div>
      </div>

      <div className="flex justify-center gap-3 sm:gap-6 mt-4 shrink-0">
        {options.map((emoji, i) => (
          <button key={i} onClick={() => handleChoice(emoji)} className="w-16 h-16 sm:w-24 sm:h-24 bg-white border-2 border-orange-400 rounded-2xl text-4xl sm:text-6xl shadow-md hover:scale-105 transition-all">
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PatternGame;
