
import React, { useState, useEffect } from 'react';
import { COLORS, UI_STRINGS } from '../constants';
import { GameProps } from '../types';
import { sounds } from '../App';

const ColorGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const currentColors = COLORS[lang];
  const colorItems = Object.keys(currentColors);
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1);
  const [targetColor, setTargetColor] = useState<string>('');
  const [choices, setChoices] = useState<string[]>([]);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generateNewRound();
  }, [level, round, isWon, lang]);

  const generateNewRound = () => {
    const target = colorItems[Math.floor(Math.random() * colorItems.length)];
    setTargetColor(target);
    const count = level === 1 ? 4 : level === 2 ? 6 : 8;
    const otherColors = colorItems.filter(c => c !== target).sort(() => 0.5 - Math.random());
    const roundChoices = [target, ...otherColors.slice(0, count - 1)].sort(() => 0.5 - Math.random());
    setChoices(roundChoices);
  };

  const handleChoice = (color: string) => {
    if (color === targetColor) {
      sounds.correct();
      if (round < 3) {
        setRound(r => r + 1);
      } else if (level < 3) {
        setLevel(l => l + 1);
        setRound(1);
      } else {
        setIsWon(true);
        onComplete();
      }
    } else {
      sounds.wrong();
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center p-4 animate-fadeIn text-center">
        <div className="text-7xl mb-4 animate-bounce">🌈</div>
        <h2 className="text-3xl font-kids text-blue-500 mb-2">{lang === 'pl' ? 'KRÓL KOLORÓW!' : 'COLOR KING!'}</h2>
        <button onClick={() => { sounds.click(); setLevel(1); setRound(1); setIsWon(false); }} className="bg-blue-500 text-white font-bold px-8 py-3 rounded-full shadow-lg">
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-full w-full justify-center gap-2 p-2 overflow-hidden">
      <div className="flex justify-between w-full max-w-lg font-kids text-sm sm:text-lg shrink-0">
        <span className="text-blue-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.task} {round}/3</span>
      </div>

      <div className="text-center shrink-0">
        <div className="inline-block p-4 sm:p-6 rounded-3xl bg-white border-2 border-slate-50 shadow-sm animate-pulse mb-2">
            <h2 className="text-3xl sm:text-5xl font-kids" style={{ color: targetColor === '🔴' ? 'red' : targetColor === '🔵' ? 'blue' : targetColor === '🟢' ? 'green' : targetColor === '🟡' ? 'gold' : targetColor === '🟣' ? 'purple' : 'orange' }}>
                {currentColors[targetColor as keyof typeof currentColors]}
            </h2>
        </div>
      </div>

      <div className={`grid gap-2 sm:gap-4 w-full max-w-xl max-h-[50vh] overflow-hidden ${level === 1 ? 'grid-cols-2' : level === 2 ? 'grid-cols-3' : 'grid-cols-4'}`}>
        {choices.map((emoji) => (
          <button
            key={emoji}
            onClick={() => handleChoice(emoji)}
            className="bg-white border-2 border-slate-50 rounded-2xl p-4 sm:p-6 text-4xl sm:text-6xl hover:scale-105 active:scale-95 transition-all shadow-md flex items-center justify-center aspect-square"
          >
            {emoji}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-1.5 shrink-0">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className={`w-3 h-3 rounded-full border transition-all ${(level - 1) * 3 + round > i ? 'bg-blue-400 border-blue-500' : 'bg-slate-100 border-slate-200'}`} />
        ))}
      </div>
    </div>
  );
};

export default ColorGame;
