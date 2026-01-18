
import React, { useState, useEffect } from 'react';
import { UI_STRINGS } from '../constants';
import { GameProps } from '../types';
import { sounds } from '../App';

const WORDS = {
  pl: [
    [ { word: 'KOT', hint: '🐱' }, { word: 'DOM', hint: '🏠' }, { word: 'SOK', hint: '🧃' }, { word: 'LAS', hint: '🌲' } ],
    [ { word: 'LODY', hint: '🍦' }, { word: 'AUTO', hint: '🚗' }, { word: 'MAMA', hint: '👩‍🦰' }, { word: 'RYBA', hint: '🐟' } ],
    [ { word: 'BALON', hint: '🎈' }, { word: 'SERCE', hint: '❤️' }, { word: 'RAKIETA', hint: '🚀' }, { word: 'SŁOŃCE', hint: '☀️' } ]
  ],
  en: [
    [ { word: 'CAT', hint: '🐱' }, { word: 'DOG', hint: '🐶' }, { word: 'SUN', hint: '☀️' }, { word: 'BUS', hint: '🚌' } ],
    [ { word: 'FISH', hint: '🐟' }, { word: 'HOME', hint: '🏠' }, { word: 'BIRD', hint: '🐦' }, { word: 'TREE', hint: '🌳' } ],
    [ { word: 'APPLE', hint: '🍎' }, { word: 'HEART', hint: '❤️' }, { word: 'PLANE', hint: '✈️' }, { word: 'FLOWER', hint: '🌸' } ]
  ]
};

const WordGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [level, setLevel] = useState(1);
  const [wordIndex, setWordIndex] = useState(0);
  const [letters, setLetters] = useState<string[]>([]);
  const [assembled, setAssembled] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];
  const currentLevelWords = WORDS[lang][level - 1];
  const currentWordData = currentLevelWords[wordIndex];

  useEffect(() => {
    if (!isWon) initWord();
  }, [level, wordIndex, isWon, lang]);

  const shuffleArray = (array: string[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    if (shuffled.join('') === array.join('')) return shuffleArray(shuffled);
    return shuffled;
  };

  const initWord = () => {
    const wordArr = currentWordData.word.split('');
    setLetters(shuffleArray(wordArr));
    setAssembled([]);
    setCompleted(false);
  };

  const handleLetterClick = (letter: string, index: number) => {
    if (completed) return;
    sounds.click();
    const newAssembled = [...assembled, letter];
    setAssembled(newAssembled);
    const newLetters = [...letters];
    newLetters.splice(index, 1);
    setLetters(newLetters);
    if (newAssembled.join('') === currentWordData.word) {
      setTimeout(() => {
        sounds.correct();
        setCompleted(true);
      }, 200);
    }
  };

  const handleAssembledClick = (index: number) => {
    if (completed) return;
    const letterToRemove = assembled[index];
    if (!letterToRemove) return;
    sounds.click();
    const newAssembled = [...assembled];
    newAssembled.splice(index, 1);
    setAssembled(newAssembled);
    setLetters([...letters, letterToRemove]);
  };

  const nextWord = () => {
    sounds.click();
    if (wordIndex < 3) {
      setWordIndex(w => w + 1);
    } else if (level < 3) {
      setLevel(l => l + 1);
      setWordIndex(0);
    } else {
      setIsWon(true);
      onComplete();
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center p-4 animate-fadeIn text-center">
        <div className="text-7xl mb-4 animate-bounce">📖</div>
        <h2 className="text-3xl font-kids text-green-500 mb-4">{lang === 'pl' ? 'WIELKI PISARZ!' : 'GREAT WRITER!'}</h2>
        <button onClick={() => { sounds.click(); setLevel(1); setWordIndex(0); setIsWon(false); }} className="bg-green-500 text-white font-bold px-8 py-3 rounded-full shadow-lg">
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-full w-full justify-center gap-3 p-2">
      <div className="flex justify-between w-full max-w-lg font-kids text-sm sm:text-lg shrink-0">
        <span className="text-green-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.word} {wordIndex + 1}/4</span>
      </div>

      <div className="text-5xl sm:text-7xl p-4 sm:p-6 bg-white rounded-3xl border-2 border-slate-50 shadow-inner shrink-0 animate-float">
        {currentWordData.hint}
      </div>

      <div className="flex flex-wrap justify-center gap-1 sm:gap-2 mb-2 min-h-[60px] shrink-0">
        {currentWordData.word.split('').map((_, i) => (
          <div
            key={i}
            onClick={() => handleAssembledClick(i)}
            className={`w-10 h-14 sm:w-14 sm:h-20 border-b-4 flex items-center justify-center text-2xl sm:text-4xl font-kids transition-all cursor-pointer ${
              assembled[i] ? 'border-green-500 text-green-600' : 'border-slate-200 text-transparent'
            }`}
          >
            {assembled[i] || '_'}
          </div>
        ))}
      </div>

      {!completed ? (
        <div className="flex flex-col items-center gap-4 shrink-0 overflow-hidden">
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-lg">
            {letters.map((letter, i) => (
                <button
                key={`${letter}-${i}`}
                onClick={() => handleLetterClick(letter, i)}
                className="w-12 h-12 sm:w-16 sm:h-16 bg-white border-2 border-green-400 rounded-xl text-xl sm:text-2xl font-kids shadow-md hover:scale-105 active:scale-95 text-green-700 flex items-center justify-center transition-all animate-bounceIn"
                >
                {letter}
                </button>
            ))}
            </div>
        </div>
      ) : (
        <div className="text-center shrink-0">
          <p className="text-2xl font-kids text-green-500 mb-4">{t.correct} 🎉</p>
          <button
            onClick={nextWord}
            className="bg-green-500 text-white font-bold px-8 py-2.5 rounded-full shadow-md hover:scale-105"
          >
            {t.next}
          </button>
        </div>
      )}
    </div>
  );
};

export default WordGame;
