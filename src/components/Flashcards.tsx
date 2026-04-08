import { useState } from 'react';
import { flashcards } from '../data';

export function Flashcards() {
  const [fcIndex, setFcIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = flashcards[fcIndex];

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setFcIndex((prev) => (prev + 1) % flashcards.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setFcIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }, 150);
  };

  return (
    <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif font-bold text-white mb-2">Study Flashcards</h2>
        <p className="text-slate-400">Tap the card to reveal key indications</p>
      </div>

      <div 
        className="relative w-full h-80 perspective-1000 cursor-pointer mb-8"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`w-full h-full transition-transform duration-500 preserve-3d relative ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-[#1e1c35] to-[#2a2745] border border-[#2e2b4a] rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl">
            <div className="text-[10px] tracking-widest uppercase text-slate-400 mb-4 font-mono">Remedy</div>
            <div className="font-serif text-3xl font-bold leading-snug" style={{ color: currentCard.color }}>
              {currentCard.front}
            </div>
            <div className="text-xs text-teal-400 mt-8 opacity-60">Tap to flip</div>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-[#1e2d35] to-[#1e2a3e] border border-[#2e2b4a] rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl">
            <div className="text-[10px] tracking-widest uppercase text-slate-400 mb-4 font-mono">Key Indications</div>
            <div className="font-serif text-lg text-slate-200 leading-relaxed whitespace-pre-line">
              {currentCard.back}
            </div>
          </div>

        </div>
      </div>

      <div className="flex items-center justify-center gap-6">
        <button 
          onClick={(e) => { e.stopPropagation(); prevCard(); }}
          className="px-6 py-3 rounded-xl bg-[#1a1830] border border-[#2e2b4a] text-slate-300 hover:border-purple-400 transition-colors font-sans text-sm"
        >
          ← Prev
        </button>
        <span className="font-mono text-sm text-slate-400 w-16 text-center">
          {fcIndex + 1} / {flashcards.length}
        </span>
        <button 
          onClick={(e) => { e.stopPropagation(); nextCard(); }}
          className="px-6 py-3 rounded-xl bg-[#1a1830] border border-[#2e2b4a] text-slate-300 hover:border-teal-400 transition-colors font-sans text-sm"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
