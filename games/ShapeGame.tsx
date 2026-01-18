
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';
import { sounds } from '../App';

const SHAPES_DATA = {
  pl: [
    { name: 'Koło', icon: '⭕' }, { name: 'Kwadrat', icon: '🟦' }, { name: 'Trójkąt', icon: '🔺' },
    { name: 'Serce', icon: '❤️' }, { name: 'Gwiazda', icon: '⭐' }, { name: 'Diament', icon: '💎' },
    { name: 'Chmura', icon: '☁️' }, { name: 'Księżyc', icon: '🌙' }, { name: 'Słońce', icon: '☀️' },
    { name: 'Kwiatek', icon: '🌸' }, { name: 'Motyl', icon: '🦋' }, { name: 'Jabłko', icon: '🍎' }
  ],
  en: [
    { name: 'Circle', icon: '⭕' }, { name: 'Square', icon: '🟦' }, { name: 'Triangle', icon: '🔺' },
    { name: 'Heart', icon: '❤️' }, { name: 'Star', icon: '⭐' }, { name: 'Diamond', icon: '💎' },
    { name: 'Cloud', icon: '☁️' }, { name: 'Moon', icon: '🌙' }, { name: 'Sun', icon: '☀️' },
    { name: 'Flower', icon: '🌸' }, { name: 'Butterfly', icon: '🦋' }, { name: 'Apple', icon: '🍎' }
  ]
};

const ShapeGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const currentPool = SHAPES_DATA[lang];
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1);
  const [target, setTarget] = useState(currentPool[0]);
  const [choices, setChoices] = useState<typeof currentPool>([]);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generate();
  }, [level, round, isWon, lang]);

  const generate = () => {
    const count = level === 1 ? 6 : level === 2 ? 8 : 12;
    const pool = [...currentPool].sort(() => Math.random() - 0.5).slice(0, count);
    const next = pool[Math.floor(Math.random() * pool.length)];
    setTarget(next);
    setChoices(pool.sort(() => Math.random() - 0.5));
  };

  const handleChoice = (shape: typeof currentPool[0]) => {
    if (shape.name === target.name) {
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
        <div className="text-7xl mb-4 animate-bounce">📐</div>
        <h2 className="text-3xl font-kids text-purple-600 mb-2">{lang === 'pl' ? 'MISTRZ FIGUR!' : 'SHAPE MASTER!'}</h2>
        <button onClick={() => { sounds.click(); setLevel(1); setRound(1); setIsWon(false); }} className="bg-purple-500 text-white font-bold px-8 py-3 rounded-full shadow-lg">
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-full w-full justify-center gap-2 p-2 overflow-hidden">
      <div className="flex justify-between w-full max-w-lg font-kids text-sm sm:text-lg shrink-0">
        <span className="text-purple-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.task} {round}/3</span>
      </div>

      <div className="text-center shrink-0 mb-2">
        <div className="inline-block px-6 py-2 bg-purple-50 rounded-2xl border-2 border-purple-100">
            <h2 className="text-2xl sm:text-4xl font-kids text-purple-600">{target.name}</h2>
        </div>
      </div>

      <div className={`grid gap-2 sm:gap-3 w-full max-w-xl max-h-[55vh] overflow-hidden ${level === 1 ? 'grid-cols-3' : 'grid-cols-4'}`}>
        {choices.map((shape) => (
          <button
            key={shape.name}
            onClick={() => handleChoice(shape)}
            className="aspect-square flex items-center justify-center text-4xl sm:text-6xl rounded-2xl border-2 bg-white border-slate-50 hover:border-purple-200 hover:scale-105 transition-all shadow-md"
          >
            {shape.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShapeGame;
