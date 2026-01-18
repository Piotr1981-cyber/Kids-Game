
import React, { useState, useEffect } from 'react';
import { ANIMALS, UI_STRINGS } from '../constants';
import { Card, GameProps } from '../types';
import { sounds } from '../App';

const MemoryGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [level, setLevel] = useState(1);
  const [isWon, setIsWon] = useState(false);
  const [isLevelCleared, setIsLevelCleared] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    initializeLevel(level);
  }, [level]);

  const initializeLevel = (currentLevel: number) => {
    const pairCounts = [3, 6, 8];
    const pairsNeeded = pairCounts[currentLevel - 1];
    const selectedAnimals = [...ANIMALS].sort(() => 0.5 - Math.random()).slice(0, pairsNeeded);
    const gameCards = [...selectedAnimals, ...selectedAnimals]
      .sort(() => 0.5 - Math.random())
      .map((animal, index) => ({
        id: index,
        content: animal,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(gameCards);
    setFlippedIds([]);
    setIsLevelCleared(false);
  };

  const handleCardClick = (id: number) => {
    if (flippedIds.length === 2 || cards[id].isFlipped || cards[id].isMatched || isLevelCleared) return;

    sounds.click();
    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlippedIds = [...flippedIds, id];
    setFlippedIds(newFlippedIds);

    if (newFlippedIds.length === 2) {
      const [firstId, secondId] = newFlippedIds;
      if (newCards[firstId].content === newCards[secondId].content) {
        setTimeout(() => sounds.correct(), 100);
        newCards[firstId].isMatched = true;
        newCards[secondId].isMatched = true;
        setCards(newCards);
        setFlippedIds([]);
        
        if (newCards.every(card => card.isMatched)) {
          setIsLevelCleared(true);
          setTimeout(() => {
            if (level < 3) {
              setLevel(l => l + 1);
            } else {
              setIsWon(true);
              onComplete();
            }
          }, 1200);
        }
      } else {
        setTimeout(() => {
          newCards[firstId].isFlipped = false;
          newCards[secondId].isFlipped = false;
          setCards(newCards);
          setFlippedIds([]);
        }, 800);
      }
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center p-4 animate-fadeIn text-center">
        <div className="text-7xl mb-4 animate-bounce">🏆</div>
        <h2 className="text-3xl font-kids text-pink-500 mb-2">{t.correct}</h2>
        <button 
          onClick={() => { sounds.click(); setLevel(1); setIsWon(false); }}
          className="bg-pink-500 text-white font-bold px-8 py-3 rounded-full hover:scale-105 transition-all shadow-lg"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full h-full justify-center gap-4">
      <div className="text-center shrink-0">
        <h3 className="text-xl font-kids text-pink-500">{t.level} {level}</h3>
      </div>
      
      <div className={`grid gap-2 sm:gap-4 max-h-[65vh] ${level === 1 ? 'grid-cols-3' : 'grid-cols-4'} aspect-square sm:aspect-auto`}>
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={`w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center text-3xl sm:text-5xl cursor-pointer rounded-xl sm:rounded-2xl transition-all duration-300 transform shadow-md ${
              card.isFlipped || card.isMatched 
                ? 'bg-white border-2 sm:border-4 border-pink-400 rotate-0' 
                : 'bg-pink-500 border-2 sm:border-4 border-pink-700 -rotate-3 hover:scale-105'
            }`}
          >
            {(card.isFlipped || card.isMatched) ? card.content : '?'}
          </div>
        ))}
      </div>

      <div className="flex gap-2 shrink-0">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-2 w-8 sm:w-12 rounded-full ${i <= level ? 'bg-pink-500' : 'bg-slate-200'}`} />
        ))}
      </div>
    </div>
  );
};

export default MemoryGame;
