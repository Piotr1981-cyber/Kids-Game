
import React, { useState, useEffect } from 'react';
import { FRUITS, UI_STRINGS } from '../constants';
import { GameProps } from '../types';
import { sounds } from '../App';

const MathGame: React.FC<GameProps> = ({ lang, onComplete }) => {
  const [level, setLevel] = useState(1); 
  const [round, setRound] = useState(1);
  const [problem, setProblem] = useState<{ a: number; b: number; result: number; op: string; fruitA: string; fruitB: string }>({ 
    a: 0, b: 0, result: 0, op: '+', fruitA: '🍎', fruitB: '🍐' 
  });
  const [options, setOptions] = useState<number[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isWon, setIsWon] = useState(false);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    if (!isWon) generateProblem();
  }, [level, round, isWon]);

  const generateProblem = () => {
    let a, b, res, op;
    const fruits = [...FRUITS].sort(() => Math.random() - 0.5);
    const fruitA = fruits[0];
    const fruitB = fruits[1];

    if (level === 1) {
      a = Math.floor(Math.random() * 5) + 1;
      b = Math.floor(Math.random() * 5) + 1;
      res = a + b;
      op = '+';
    } else if (level === 2) {
      res = Math.floor(Math.random() * 5) + 1;
      b = Math.floor(Math.random() * 5) + 1;
      a = res + b; 
      op = '-';
    } else {
      const isAdd = Math.random() > 0.5;
      if (isAdd) {
        a = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        res = a + b;
        op = '+';
      } else {
        res = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        a = res + b;
        op = '-';
      }
    }
    
    const opts = [res];
    while (opts.length < 4) {
      const rand = Math.max(0, res + (Math.floor(Math.random() * 7) - 3));
      if (!opts.includes(rand)) opts.push(rand);
    }
    
    setProblem({ a, b, result: res, op, fruitA, fruitB });
    setOptions(opts.sort(() => Math.random() - 0.5));
    setIsCorrect(null);
  };

  const handleChoice = (num: number) => {
    if (isCorrect !== null) return;

    if (num === problem.result) {
      sounds.correct();
      setIsCorrect(true);
      setTimeout(() => {
        if (round < 3) {
          setRound(r => r + 1);
        } else if (level < 3) {
          setLevel(l => l + 1);
          setRound(1);
        } else {
          setIsWon(true);
          onComplete();
        }
      }, 1200);
    } else {
      sounds.wrong();
      setIsCorrect(false);
      setTimeout(() => setIsCorrect(null), 800);
    }
  };

  if (isWon) {
    return (
      <div className="flex flex-col items-center justify-center p-4 animate-fadeIn text-center">
        <div className="text-7xl mb-4 animate-bounce">🥇</div>
        <h2 className="text-3xl font-kids text-yellow-500 mb-4">{lang === 'pl' ? 'MATEMATYCZNY AS!' : 'MATH ACE!'}</h2>
        <button 
          onClick={() => { sounds.click(); setLevel(1); setRound(1); setIsWon(false); }}
          className="bg-yellow-400 text-white font-bold px-8 py-3 rounded-full shadow-lg"
        >
          {t.playAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-full w-full justify-center gap-2 sm:gap-4 p-2">
      <div className="flex justify-between w-full max-w-lg font-kids text-sm sm:text-lg shrink-0">
        <span className="text-yellow-500">{t.level} {level}</span>
        <span className="text-slate-300">{t.task} {round}/3</span>
      </div>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-6 items-center bg-white p-4 sm:p-6 rounded-3xl border-2 border-slate-100 shadow-sm w-full max-w-2xl max-h-[45vh] overflow-hidden">
        <div className="flex flex-col items-center">
          <div className="grid grid-cols-3 gap-0.5 sm:gap-1 min-h-[40px] max-w-[120px]">
            {Array.from({ length: problem.a }).map((_, i) => (
              <span key={i} className="text-xl sm:text-2xl">{problem.fruitA}</span>
            ))}
          </div>
          <span className="text-xl sm:text-2xl font-kids bg-slate-50 px-3 py-0.5 rounded-lg border mt-1">{problem.a}</span>
        </div>

        <span className="text-2xl sm:text-4xl font-kids text-slate-400">{problem.op}</span>

        <div className="flex flex-col items-center">
          <div className="grid grid-cols-3 gap-0.5 sm:gap-1 min-h-[40px] max-w-[120px]">
            {Array.from({ length: problem.b }).map((_, i) => (
              <span key={i} className="text-xl sm:text-2xl">{problem.fruitB}</span>
            ))}
          </div>
          <span className="text-xl sm:text-2xl font-kids bg-slate-50 px-3 py-0.5 rounded-lg border mt-1">{problem.b}</span>
        </div>

        <span className="text-2xl sm:text-4xl font-kids text-slate-400">=</span>
        <div className={`w-14 h-14 sm:w-20 sm:h-20 flex items-center justify-center text-3xl sm:text-5xl font-kids border-4 rounded-2xl transition-all shadow-sm ${
            isCorrect === true ? 'bg-green-100 border-green-400 text-green-600' : 'bg-white border-yellow-300 text-yellow-200'
        }`}>
            {isCorrect === true ? problem.result : '?'}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 shrink-0">
        {options.map((opt) => (
          <button
            key={opt}
            disabled={isCorrect !== null}
            onClick={() => handleChoice(opt)}
            className={`w-12 h-12 sm:w-16 sm:h-16 bg-white border-2 rounded-xl sm:rounded-2xl text-xl sm:text-2xl font-kids transition-all shadow-md flex items-center justify-center ${
                isCorrect === true && opt === problem.result ? 'border-green-500 bg-green-50' : 'border-yellow-400 hover:scale-105 active:scale-95'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="h-8 shrink-0">
        {isCorrect === true && <p className="text-xl font-kids text-green-500 animate-bounce">{t.correct}</p>}
        {isCorrect === false && <p className="text-lg font-kids text-red-400 animate-shake">{t.wrong}</p>}
      </div>
    </div>
  );
};

export default MathGame;
