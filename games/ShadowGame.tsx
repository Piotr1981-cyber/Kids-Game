
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';
import { sounds } from '../App';

const OBJECTS = [
  { icon: '✈️', name: { en: 'Airplane', pl: 'Samolot' } },
  { icon: '🚗', name: { en: 'Car', pl: 'Auto' } },
  { icon: '🚢', name: { en: 'Ship', pl: 'Statek' } },
  { icon: '🚲', name: { en: 'Bike', pl: 'Rower' } },
  { icon: '🚀', name: { en: 'Rocket', pl: 'Rakieta' } },
  { icon: '🚂', name: { en: 'Train', pl: 'Pociąg' } },
  { icon: '🚁', name: { en: 'Helicopter', pl: 'Helikopter' } },
  { icon: '🚜', name: { en: 'Tractor', pl: 'Traktor' } },
  { icon: '🐘', name: { en: 'Elephant', pl: 'Słoń' } },
  { icon: '🦉', name: { en: 'Owl', pl: 'Sowa' } },
  { icon: '🦒', name: { en: 'Giraffe', pl: 'Żyrafa' } }
];

const ShadowGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1);
  const [target, setTarget] = useState(OBJECTS[0]);
  const [choices, setChoices] = useState<typeof OBJECTS>([]);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generate();
  }, [level, round, isWon, lang]);

  const generate = () => {
    const next = OBJECTS[Math.floor(Math.random() * OBJECTS.length)];
    setTarget(next);
    const count = level === 1 ? 4 : level === 2 ? 6 : 8;
    const pool = [...OBJECTS].filter(obj => obj.icon !== next.icon).sort(() => Math.random() - 0.5);
    setChoices([...pool.slice(0, count - 1), next].sort(() => Math.random() - 0.5));
  };

  const handleChoice = (obj: typeof OBJECTS[0]) => {
    if (obj.icon === target.icon) {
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
        <div className="text-7xl mb-4 animate-bounce">👤</div>
        <h2 className="text-3xl font-kids text-teal-600 mb-4">{lang === 'pl' ? 'MISTRZ CIENI!' : 'SHADOW MASTER!'}</h2>
        <button onClick={() => { sounds.click(); setLevel(1); setRound(1); setIsWon(false); }} className="bg-teal-500 text-white font-bold px-8 py-3 rounded-full shadow-lg">
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-full w-full justify-center gap-2 p-2 overflow-hidden">
      <div className="flex justify-between w-full max-w-lg font-kids text-sm shrink-0">
        <span className="text-teal-500">{t.level} {level}</span>
        <span className="text-slate-300">{round}/3</span>
      </div>

      <div className="text-center shrink-0 my-2">
        <div className="inline-block p-6 bg-white border-4 border-slate-50 rounded-3xl shadow-sm">
          <span className="text-7xl sm:text-9xl block select-none" style={{ filter: 'brightness(0)', WebkitFilter: 'brightness(0)' }}>
            {target.icon}
          </span>
        </div>
      </div>

      <div className={`grid gap-2 sm:gap-4 w-full max-w-xl max-h-[45vh] overflow-hidden ${level === 1 ? 'grid-cols-2' : 'grid-cols-4'}`}>
        {choices.map((obj) => (
          <button key={obj.icon} onClick={() => handleChoice(obj)} className="aspect-square bg-white border-2 border-teal-50 rounded-2xl text-4xl sm:text-6xl hover:scale-105 transition-all shadow-md flex items-center justify-center">
            {obj.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShadowGame;
