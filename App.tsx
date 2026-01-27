
import React, { useState, useEffect, useCallback } from 'react';
import { GAMES, UI_STRINGS } from './constants';
import { GameType, Language, BillingInfo } from './types';
import { GoogleGenAI } from "@google/genai";
import confetti from 'canvas-confetti';

import MemoryGame from './games/MemoryGame';
import MathGame from './games/MathGame';
import ColorGame from './games/ColorGame';
import WordGame from './games/WordGame';
import ShapeGame from './games/ShapeGame';
import PatternGame from './games/PatternGame';
import ShadowGame from './games/ShadowGame';
import DifferenceGame from './games/DifferenceGame';

class SoundManager {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  public async resume() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  private async playTone(freq: number, type: OscillatorType, duration: number, volume: number = 0.1) {
    if (!this.enabled) return;
    await this.resume();
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);
    gain.gain.setValueAtTime(volume, this.ctx!.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx!.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx!.destination);
    osc.start();
    osc.stop(this.ctx!.currentTime + duration);
  }

  async click() { await this.playTone(600, 'sine', 0.1); }
  async correct() {
    await this.playTone(523, 'triangle', 0.3, 0.15);
    setTimeout(() => this.playTone(659, 'triangle', 0.3, 0.15), 100);
  }
  async wrong() { await this.playTone(200, 'sawtooth', 0.2, 0.05); }
  async win() {
    [523, 659, 783, 1046].forEach((t, i) => {
      setTimeout(() => this.playTone(t, 'sine', 0.6, 0.1), i * 150);
    });
  }
}

export const sounds = new SoundManager();

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameType | null>(null);
  const [score, setScore] = useState(() => {
    const saved = localStorage.getItem('super_kids_score');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [lang, setLang] = useState<Language>('pl');
  const [isMuted, setIsMuted] = useState(() => localStorage.getItem('super_kids_muted') === 'true');
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [showBilling, setShowBilling] = useState(false);
  const [billingInfo, setBillingInfo] = useState<BillingInfo | null>(null);

  const t = UI_STRINGS[lang];

  // Odblokowanie dźwięku przy pierwszym dotknięciu ekranu
  useEffect(() => {
    const handleUnlock = () => {
      sounds.resume();
      window.removeEventListener('click', handleUnlock);
      window.removeEventListener('touchstart', handleUnlock);
    };
    window.addEventListener('click', handleUnlock);
    window.addEventListener('touchstart', handleUnlock);
    return () => {
      window.removeEventListener('click', handleUnlock);
      window.removeEventListener('touchstart', handleUnlock);
    };
  }, []);

  useEffect(() => {
    sounds.enabled = !isMuted;
    localStorage.setItem('super_kids_muted', isMuted.toString());
  }, [isMuted]);

  useEffect(() => {
    localStorage.setItem('super_kids_score', score.toString());
  }, [score]);

  const triggerConfetti = () => {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
  };

  const getAiEncouragement = async (gameName: string) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Kid won ${gameName}. 2-3 joyful words in ${lang}. NO JSON, JUST STRING.`;
      const response = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: prompt });
      const message = response.text?.trim() || "Super! 🌟";
      speakAndShow(message);
    } catch {
      speakAndShow(lang === 'pl' ? "Brawo! 🚀" : "Great job! 🚀");
    }
  };

  const speakAndShow = (message: string) => {
    setAiMessage(message);
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = lang === 'pl' ? 'pl-PL' : 'en-US';
    window.speechSynthesis.speak(utterance);
    setTimeout(() => setAiMessage(null), 3000);
  };

  const checkBillingInfo = async () => {
    try {
      const apiKey = process.env.API_KEY;
      const info: BillingInfo = {
        apiKeyPresent: !!apiKey,
        model: 'gemini-3-flash-preview'
      };
      setBillingInfo(info);
      setShowBilling(true);
    } catch (error) {
      setBillingInfo({
        apiKeyPresent: false,
        error: t.billingError
      });
      setShowBilling(true);
    }
  };

  const handleGameComplete = (points: number = 10) => {
    setScore(s => s + points);
    sounds.win();
    triggerConfetti();
    const gameTitle = GAMES.find(g => g.id === activeGame)?.title[lang] || "";
    getAiEncouragement(gameTitle);
  };

  const closeGame = () => {
    sounds.click();
    setActiveGame(null);
    setAiMessage(null);
  };

  const renderGame = () => {
    const props = { key: lang, lang, onComplete: () => handleGameComplete(10) };
    switch (activeGame) {
      case 'memory': return <MemoryGame {...props} />;
      case 'math': return <MathGame {...props} />;
      case 'colors': return <ColorGame {...props} />;
      case 'words': return <WordGame {...props} onComplete={() => handleGameComplete(20)} />;
      case 'shapes': return <ShapeGame {...props} />;
      case 'patterns': return <PatternGame {...props} onComplete={() => handleGameComplete(30)} onExit={closeGame} />;
      case 'shadows': return <ShadowGame {...props} />;
      case 'differences': return <DifferenceGame {...props} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-sky-50 overflow-hidden fixed inset-0 touch-none">
      <header className="h-14 sm:h-16 bg-white border-b-4 border-yellow-400 px-3 flex items-center justify-between shrink-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={closeGame}>
          <div className="text-2xl">🚀</div>
          <h1 className="text-lg font-kids text-sky-600">Super Gry!</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={() => { sounds.click(); checkBillingInfo(); }} className="p-2 text-sky-500" title={t.billingTitle}>
            💳
          </button>
          <button onClick={() => { sounds.click(); setIsMuted(!isMuted); }} className="p-2 text-sky-500">
            {isMuted ? '🔇' : '🔊'}
          </button>
          <div className="bg-yellow-100 px-2 py-1 rounded-full border-2 border-yellow-400 font-bold text-xs">
            ⭐ {score}
          </div>
          {activeGame && (
            <button onClick={closeGame} className="bg-red-500 text-white px-2 py-1 rounded-lg text-[10px] font-bold">
              {t.back}
            </button>
          )}
        </div>
      </header>

      <main className="flex-grow relative flex items-center justify-center overflow-hidden">
        {!activeGame ? (
          <div className="w-full max-w-4xl h-full flex flex-col items-center justify-center p-4">
            <h2 className="text-xl font-kids text-slate-700 mb-6 text-center">{t.greeting}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full overflow-y-auto max-h-[70dvh] px-2 pb-10">
              {GAMES.map((game) => (
                <button
                  key={game.id}
                  onClick={() => { sounds.click(); setActiveGame(game.id); }}
                  className={`${game.color} rounded-2xl p-4 shadow-lg active:scale-95 transition-all flex flex-col items-center justify-center aspect-square`}
                >
                  <div className="text-5xl mb-2 animate-float">{game.icon}</div>
                  <h3 className="text-[11px] sm:text-xs font-kids text-white uppercase tracking-wider">{game.title[lang]}</h3>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center p-2 animate-fadeIn">
            {renderGame()}
          </div>
        )}
      </main>

      {aiMessage && (
        <div className="fixed bottom-6 right-6 z-[100] animate-bounce">
           <div className="bg-white border-2 border-sky-400 p-3 rounded-2xl shadow-2xl">
             <p className="font-kids text-xs text-sky-700">🤖 {aiMessage}</p>
           </div>
        </div>
      )}

      {showBilling && billingInfo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full">
            <h2 className="text-xl font-kids text-sky-600 mb-4">💳 {t.billingTitle}</h2>
            <div className="space-y-3">
              {billingInfo.error ? (
                <p className="text-red-500 text-sm">{billingInfo.error}</p>
              ) : (
                <>
                  <div className="bg-sky-50 p-3 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">{t.billingModel}:</p>
                    <p className="font-bold text-sky-700">{billingInfo.model}</p>
                  </div>
                  <div className="bg-sky-50 p-3 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">{t.billingApiKey}:</p>
                    <p className="font-bold text-sky-700">
                      {billingInfo.apiKeyPresent ? (
                        <span className="text-green-600">✅ {t.billingApiKeyPresent}</span>
                      ) : (
                        <span className="text-red-600">❌ {t.billingApiKeyMissing}</span>
                      )}
                    </p>
                  </div>
                </>
              )}
            </div>
            <button 
              onClick={() => { sounds.click(); setShowBilling(false); }}
              className="mt-4 w-full bg-sky-500 text-white py-2 px-4 rounded-lg font-bold hover:bg-sky-600 transition-colors"
            >
              {t.billingClose}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
