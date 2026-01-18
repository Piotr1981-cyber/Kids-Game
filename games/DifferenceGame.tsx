
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';
import { sounds } from '../App';

const SETS = [
  { items: ['🍕', '🍕', '🍕', '🍔'], odd: '🍔' },
  { items: ['🌲', '🌴', '🌲', '🌲'], odd: '🌴' },
  { items: ['🐱', '🐱', '🐶', '🐱'], odd: '🐶' },
  { items: ['⚽', '🏀', '⚽', '⚽'], odd: '🏀' },
  { items: ['🌹', '🌹', '🌻', '🌹'], odd: '🌻' },
  { items: ['🏠', '⛺', '🏠', '🏠'], odd: '⛺' },
  { items: ['🚀', '🚀', '✈️', '🚀'], odd: '✈️' },
  { items: ['🍎', '🍏', '🍎', '🍎'], odd: '🍏' }
];

const DifferenceGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1);
  const [displayItems, setDisplayItems] = useState<string[]>([]);
  const [oddItem, setOddItem] = useState('');
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generate();
  }, [level, round, isWon, lang]);

  const generate = () => {
    const s = SETS[Math.floor(Math.random() * SETS.length)];
    const count = level === 1 ? 4 : level === 2 ? 6 : 9;
    let items = [];
    const normalItem = s.items[0] === s.odd ? s.items[1] : s.items[0];
    for (let i = 0; i < count - 1; i++) items.push(normalItem);
    items.push(s.odd);
    setOddItem(s.odd);
    setDisplayItems(items.sort(() => Math.random() - 0.5));
  };

  const handleChoice = (item: string) => {
    if (item === oddItem) {
      sounds.correct();
      if (round < 3) setRound(r => r + 1);
      else if (level < 3) { setLevel(l => l + 1); setRound(1); }
      else { setIsWon(true); onComplete(); }
    } else {
      sounds.wrong();
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center p-4 animate-fadeIn text-center">
        <div className="text-7xl mb-4 animate-bounce">🔍</div>
        <h2 className="text-3xl font-kids text-red-500 mb-4">{lang === 'pl' ? 'BYSTRE OCZKO!' : 'SHARP EYE!'}</h2>
        <button onClick={() => { sounds.click(); setLevel(1); setRound(1); setIsWon(false); }} className="bg-red-500 text-white font-bold px-8 py-3 rounded-full shadow-lg">
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-full w-full justify-center gap-2 p-2 overflow-hidden">
      <div className="flex justify-between w-full max-w-lg font-kids text-sm shrink-0">
        <span className="text-red-500">{t.level} {level}</span>
        <span className="text-slate-300">{round}/3</span>
      </div>

      <h3 className="text-lg sm:text-2xl font-kids text-slate-700 mb-4 text-center shrink-0">
        {lang === 'pl' ? 'Co tutaj nie pasuje? 🤔' : 'What doesn\'t fit here? 🤔'}
      </h3>

      <div className={`grid gap-2 sm:gap-4 w-full max-w-xl max-h-[55vh] overflow-hidden ${level === 1 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {displayItems.map((item, i) => (
          <button key={i} onClick={() => handleChoice(item)} className="aspect-square bg-white border-2 border-red-50 rounded-2xl text-4xl sm:text-6xl hover:scale-105 transition-all shadow-md flex items-center justify-center">
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DifferenceGame;
