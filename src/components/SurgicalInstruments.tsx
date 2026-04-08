import { useState } from 'react';
import { CAT_META, INSTRUMENT_CARDS, INSTRUMENT_QUIZ } from '../instrumentsData';

export function SurgicalInstruments() {
  const [activeView, setActiveView] = useState<'notes' | 'flash' | 'quiz'>('notes');

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-white mb-2">Surgical Instruments</h2>
          <p className="text-slate-400 font-mono text-xs tracking-widest uppercase">BHMS Clinical Surgery · Instruments · OT · OSCE</p>
        </div>
        <div className="flex bg-[#161d33] p-1 rounded-xl border border-[#252f50]">
          <button 
            onClick={() => setActiveView('notes')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeView === 'notes' ? 'bg-teal-400 text-slate-900' : 'text-slate-400 hover:text-white'}`}
          >
            📋 Notes
          </button>
          <button 
            onClick={() => setActiveView('flash')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeView === 'flash' ? 'bg-teal-400 text-slate-900' : 'text-slate-400 hover:text-white'}`}
          >
            🃏 Flashcards
          </button>
          <button 
            onClick={() => setActiveView('quiz')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${activeView === 'quiz' ? 'bg-teal-400 text-slate-900' : 'text-slate-400 hover:text-white'}`}
          >
            🧠 Quiz
          </button>
        </div>
      </div>

      {activeView === 'notes' && <InstrumentsNotes />}
      {activeView === 'flash' && <InstrumentsFlashcards />}
      {activeView === 'quiz' && <InstrumentsQuiz />}
    </div>
  );
}

function InstrumentsNotes() {
  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col items-center">
        <div className="bg-teal-400 text-slate-900 font-black px-10 py-3 rounded-full shadow-[0_0_30px_rgba(45,212,191,0.3)] tracking-widest">
          SURGICAL INSTRUMENTS
        </div>
        <div className="w-0.5 h-8 bg-gradient-to-b from-teal-400 to-transparent relative">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-teal-400" />
        </div>
      </div>

      {/* Forceps Family */}
      <div className="bg-[#0e1320] border border-[#252f50] rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <h3 className="font-serif text-xl font-bold text-teal-400">FORCEPS</h3>
          <span className="px-3 py-1 rounded-full bg-teal-400/10 text-teal-400 text-[10px] font-mono font-bold tracking-widest">FAMILY</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Tissue Holding */}
          <div className="flex flex-col items-center">
            <div className="w-full text-center font-bold text-xs py-2 rounded-lg mb-2 bg-blue-400/20 text-blue-400 border border-blue-400/50">TISSUE HOLDING</div>
            <div className="w-0.5 h-4 bg-blue-400/50 relative mb-2">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-blue-400/50" />
            </div>
            <div className="space-y-2 w-full">
              {INSTRUMENT_CARDS.filter(c => c.cat === 'TH').map((c, i) => (
                <InstrumentCard key={i} card={c} />
              ))}
            </div>
          </div>

          {/* Artery / Haemostat */}
          <div className="flex flex-col items-center">
            <div className="w-full text-center font-bold text-xs py-2 rounded-lg mb-2 bg-rose-400/20 text-rose-400 border border-rose-400/50">ARTERY / HAEMOSTAT</div>
            <div className="w-0.5 h-4 bg-rose-400/50 relative mb-2">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-rose-400/50" />
            </div>
            <div className="space-y-2 w-full">
              {INSTRUMENT_CARDS.filter(c => c.cat === 'AF').map((c, i) => (
                <InstrumentCard key={i} card={c} />
              ))}
            </div>
          </div>

          {/* Dissecting */}
          <div className="flex flex-col items-center">
            <div className="w-full text-center font-bold text-xs py-2 rounded-lg mb-2 bg-emerald-400/20 text-emerald-400 border border-emerald-400/50">DISSECTING</div>
            <div className="w-0.5 h-4 bg-emerald-400/50 relative mb-2">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-emerald-400/50" />
            </div>
            <div className="space-y-2 w-full">
              {INSTRUMENT_CARDS.filter(c => c.cat === 'DF').map((c, i) => (
                <InstrumentCard key={i} card={c} />
              ))}
            </div>
          </div>

          {/* Sponge / Special */}
          <div className="flex flex-col items-center">
            <div className="w-full text-center font-bold text-xs py-2 rounded-lg mb-2 bg-amber-400/20 text-amber-400 border border-amber-400/50">SPONGE / SPECIAL</div>
            <div className="w-0.5 h-4 bg-amber-400/50 relative mb-2">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-amber-400/50" />
            </div>
            <div className="space-y-2 w-full">
              {INSTRUMENT_CARDS.filter(c => c.cat === 'SF').map((c, i) => (
                <InstrumentCard key={i} card={c} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cutting & Scissors */}
      <div className="bg-[#0e1320] border border-[#252f50] rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <h3 className="font-serif text-xl font-bold text-purple-400">CUTTING & SCISSORS</h3>
          <span className="px-3 py-1 rounded-full bg-purple-400/10 text-purple-400 text-[10px] font-mono font-bold tracking-widest">INCISION</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INSTRUMENT_CARDS.filter(c => c.cat === 'CUT').map((c, i) => (
            <InstrumentCard key={i} card={c} />
          ))}
        </div>
      </div>

      {/* Drains & Catheters */}
      <div className="bg-[#0e1320] border border-[#252f50] rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <h3 className="font-serif text-xl font-bold text-sky-400">DRAINS & CATHETERS</h3>
          <span className="px-3 py-1 rounded-full bg-sky-400/10 text-sky-400 text-[10px] font-mono font-bold tracking-widest">DRAINAGE</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {INSTRUMENT_CARDS.filter(c => c.cat === 'DRN').map((c, i) => (
            <InstrumentCard key={i} card={c} />
          ))}
        </div>
      </div>

      {/* Retractors & Scopes */}
      <div className="bg-[#0e1320] border border-[#252f50] rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <h3 className="font-serif text-xl font-bold text-pink-400">RETRACTORS & SCOPES</h3>
          <span className="px-3 py-1 rounded-full bg-pink-400/10 text-pink-400 text-[10px] font-mono font-bold tracking-widest">ENT / AIRWAY</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {INSTRUMENT_CARDS.filter(c => c.cat === 'ENT').map((c, i) => (
            <InstrumentCard key={i} card={c} />
          ))}
        </div>
      </div>

      {/* Homoeopathic Case */}
      <div className="bg-gradient-to-br from-teal-400/10 to-blue-400/5 border border-teal-400/30 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <h3 className="font-serif text-xl font-bold text-teal-400">⚗ Homoeopathic Case</h3>
          <span className="text-sm text-slate-400">(Nasal Polyp / Chronic Sinusitis)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-[#161d33] border border-teal-400/50 rounded-xl p-4">
            <div className="font-mono text-xs font-bold text-teal-400 mb-3">LYCOPODIUM 200</div>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              <li>Anger on contradiction, home-sickness</li>
              <li>Likes chicken, sour; dislikes oyster</li>
              <li>Nose block R→L; must breathe thru mouth</li>
              <li>Yellow thick discharge; &lt;4–8pm, &gt;warmth</li>
              <li>Sleep on abdomen</li>
            </ul>
          </div>
          <div className="bg-[#161d33] border border-blue-400/50 rounded-xl p-4">
            <div className="font-mono text-xs font-bold text-blue-400 mb-3">NUX VOMICA 200</div>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              <li>Anger/contradiction; over mental exertion</li>
              <li>Sedentary life, stimulants, lascivious dreams</li>
              <li>Alternate nasal obstruction</li>
              <li>Catarrhal discharge &lt;morning &gt;warmth</li>
              <li>Irrit. temperament, ambitious</li>
            </ul>
          </div>
          <div className="bg-[#161d33] border border-purple-400/50 rounded-xl p-4">
            <div className="font-mono text-xs font-bold text-purple-400 mb-3">KALI BICHROMICUM 30</div>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              <li>Cold exposure, chronic stress, beer</li>
              <li>Thick, ropy, stringy mucous expectoration</li>
              <li>Cough &lt;cold, &lt;morning</li>
              <li>Desires beer & sour things</li>
              <li>Dull, sluggish, home-sickness</li>
            </ul>
          </div>
        </div>
        <div className="bg-teal-400/10 border border-teal-400/20 rounded-lg p-3 text-xs font-mono text-teal-300">
          Rx: LYCOPODIUM 200 (2p) · SL 30 tds × 15 days · Follow-up: Breathing ↓15% · Nose block ↓10% · Cough ↓30–60%
        </div>
      </div>

    </div>
  );
}

function InstrumentCard(props: any) {
  const { card } = props;
  const meta = CAT_META[card.cat];
  return (
    <div className="bg-[#161d33] border border-[#252f50] rounded-xl relative overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all flex flex-col h-full group">
      <div className={`absolute left-0 top-0 bottom-0 w-1 z-10 ${meta.bg.replace('/10', '')}`} style={{ backgroundColor: meta.hex }} />
      
      {/* Image Section */}
      <div className="w-full h-32 overflow-hidden bg-[#0a0a12] relative">
        <div className="absolute inset-0 bg-gradient-to-t from-[#161d33] to-transparent z-10" />
        <img 
          src={meta.img} 
          alt={meta.label} 
          className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500" 
          referrerPolicy="no-referrer" 
        />
        <span className={`absolute top-3 right-3 z-20 text-[9px] font-mono font-bold px-2 py-1 rounded-md shadow-lg backdrop-blur-md bg-[#0a0a12]/80 ${meta.color} border border-white/10`}>
          {card.cat}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-4 pl-5 flex-1 flex flex-col">
        <div className="font-bold text-sm text-white leading-tight mb-2">{card.a}</div>
        <div className="text-xs text-slate-400 leading-relaxed">{card.detail}</div>
      </div>
    </div>
  );
}

function InstrumentsFlashcards() {
  const [filter, setFilter] = useState('ALL');
  const [fcIdx, setFcIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const deck = filter === 'ALL' ? INSTRUMENT_CARDS : INSTRUMENT_CARDS.filter(c => c.cat === filter);
  const currentCard = deck[fcIdx];
  const meta = currentCard ? CAT_META[currentCard.cat] : null;

  const nextCard = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => setFcIdx(prev => (prev + 1) % deck.length), 150);
  };

  const prevCard = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => setFcIdx(prev => (prev - 1 + deck.length) % deck.length), 150);
  };

  const shuffle = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => setFcIdx(Math.floor(Math.random() * deck.length)), 150);
  };

  return (
    <div className="max-w-2xl mx-auto pb-20">
      <div className="flex flex-wrap gap-2 mb-6 justify-center">
        <button onClick={() => { setFilter('ALL'); setFcIdx(0); setIsFlipped(false); }} className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${filter === 'ALL' ? 'bg-teal-400 text-slate-900 border-teal-400' : 'border-[#252f50] text-slate-400 hover:border-teal-400'}`}>ALL</button>
        {Object.entries(CAT_META).map(([key, m]) => (
          <button 
            key={key} 
            onClick={() => { setFilter(key); setFcIdx(0); setIsFlipped(false); }} 
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold border transition-colors ${filter === key ? `${m.bg} ${m.color} border-current` : `border-[#252f50] text-slate-400 hover:border-current ${m.color}`}`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {deck.length > 0 ? (
        <>
          <div className="flex justify-between items-center mb-4 text-xs font-mono text-slate-400">
            <span>Card {fcIdx + 1} of {deck.length}</span>
            <div className="w-48 h-1.5 bg-[#252f50] rounded-full overflow-hidden">
              <div className="h-full bg-teal-400 transition-all duration-300" style={{ width: `${((fcIdx + 1) / deck.length) * 100}%` }} />
            </div>
          </div>

          <div 
            className="relative w-full h-96 perspective-1000 cursor-pointer mb-8"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div className={`w-full h-full transition-transform duration-500 preserve-3d relative ${isFlipped ? 'rotate-y-180' : ''}`}>
              
              {/* Front */}
              <div className="absolute inset-0 backface-hidden bg-[#1c2440] border border-[#252f50] rounded-3xl flex flex-col items-center text-center shadow-xl overflow-hidden">
                <div className="w-full h-32 relative bg-[#0a0a12]">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c2440] to-transparent z-10" />
                  <img src={meta?.img} alt="" className="w-full h-full object-cover opacity-40" referrerPolicy="no-referrer" />
                </div>
                <div className="p-6 flex flex-col items-center justify-center flex-1 w-full relative z-20 -mt-10">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold mb-6 shadow-lg backdrop-blur-md bg-[#0a0a12]/80 border border-white/10 ${meta?.color}`}>{meta?.label}</span>
                  <div className="font-serif text-xl md:text-2xl font-bold leading-snug text-white">
                    {currentCard.q}
                  </div>
                  <div className="text-xs text-slate-500 mt-auto font-mono">↑ tap to flip</div>
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#141a2e] border border-[#252f50] rounded-3xl flex flex-col items-center text-center shadow-xl overflow-hidden">
                <div className="w-full h-32 relative bg-[#0a0a12]">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141a2e] to-transparent z-10" />
                  <img src={meta?.img} alt="" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                </div>
                <div className="p-6 flex flex-col items-center justify-center flex-1 w-full relative z-20 -mt-10">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold mb-6 shadow-lg backdrop-blur-md bg-[#0a0a12]/80 border border-white/10 ${meta?.color}`}>{meta?.label}</span>
                  <div className="font-serif text-2xl font-bold text-white mb-4">{currentCard.a}</div>
                  <div className="text-sm text-slate-300 leading-relaxed">
                    {currentCard.detail}
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="flex items-center justify-center gap-6">
            <button onClick={prevCard} className="w-12 h-12 rounded-full bg-[#161d33] border border-[#252f50] text-white flex items-center justify-center hover:border-teal-400 hover:text-teal-400 transition-colors">←</button>
            <button onClick={shuffle} className="px-6 py-2.5 rounded-xl bg-[#161d33] border border-[#252f50] text-slate-300 font-bold text-sm hover:border-teal-400 hover:text-teal-400 transition-colors">⇌ Shuffle</button>
            <button onClick={nextCard} className="w-12 h-12 rounded-full bg-[#161d33] border border-[#252f50] text-white flex items-center justify-center hover:border-teal-400 hover:text-teal-400 transition-colors">→</button>
          </div>
        </>
      ) : (
        <div className="text-center py-20 text-slate-400">No cards found for this category.</div>
      )}
    </div>
  );
}

function InstrumentsQuiz() {
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  // In a real app we'd shuffle the questions on mount.
  const currentQ = INSTRUMENT_QUIZ[qIdx];
  const progress = ((qIdx) / INSTRUMENT_QUIZ.length) * 100;

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setAnswered(true);
    setSelectedOption(idx);
    if (idx === currentQ.ans) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (qIdx < INSTRUMENT_QUIZ.length - 1) {
      setQIdx(qIdx + 1);
      setAnswered(false);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const restartQuiz = () => {
    setQIdx(0);
    setScore(0);
    setAnswered(false);
    setSelectedOption(null);
    setIsFinished(false);
  };

  if (isFinished) {
    const pct = Math.round((score / INSTRUMENT_QUIZ.length) * 100);
    let grade = 'NEEDS REVIEW';
    let color = 'text-rose-400';
    let bg = 'bg-rose-400/10 border-rose-400/30';
    let msg = 'More revision needed. Use the Flashcards mode to strengthen recall.';
    
    if (pct >= 90) { grade='DISTINCTION'; color='text-teal-400'; bg='bg-teal-400/10 border-teal-400/30'; msg='Outstanding performance! You have mastered surgical instruments.'; }
    else if (pct >= 75) { grade='FIRST CLASS'; color='text-blue-400'; bg='bg-blue-400/10 border-blue-400/30'; msg='Excellent! Strong grasp of instrument uses and indications.'; }
    else if (pct >= 60) { grade='SECOND CLASS'; color='text-amber-400'; bg='bg-amber-400/10 border-amber-400/30'; msg='Good effort. Review the instruments you missed and retry.'; }

    return (
      <div className="max-w-md mx-auto text-center bg-[#161d33] border border-[#252f50] rounded-2xl p-10 animate-in zoom-in-95 duration-300">
        <div className={`text-6xl font-black mb-2 ${color}`}>{score}</div>
        <div className="text-sm font-mono text-slate-400 mb-8">out of {INSTRUMENT_QUIZ.length} correct ({pct}%)</div>
        <div className={`inline-block px-6 py-2 rounded-full font-mono text-sm font-bold border mb-6 ${bg} ${color}`}>
          {grade}
        </div>
        <p className="text-slate-300 text-sm mb-8">{msg}</p>
        <button onClick={restartQuiz} className="px-8 py-3 rounded-xl bg-teal-400 text-slate-900 font-bold hover:bg-teal-300 transition-colors">
          ↺ Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto pb-20">
      <div className="flex items-center gap-4 mb-8">
        <div className="font-mono text-sm text-slate-400">Score: <span className="text-teal-400 font-bold">{score}</span> / {INSTRUMENT_QUIZ.length}</div>
        <div className="flex-1 h-1.5 bg-[#252f50] rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-teal-400 to-blue-500 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <div className="font-mono text-sm text-slate-400">Q {qIdx + 1} of {INSTRUMENT_QUIZ.length}</div>
      </div>

      <div className="bg-[#161d33] border border-[#252f50] rounded-2xl p-8 shadow-xl">
        <div className="font-mono text-[10px] tracking-widest text-slate-500 mb-3">QUESTION {qIdx + 1}</div>
        <h3 className="text-xl font-serif font-bold text-white mb-8 leading-relaxed">{currentQ.q}</h3>

        <div className="space-y-3">
          {currentQ.opts.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQ.ans;
            
            let btnClass = "w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center gap-4 text-sm ";
            let letterClass = "w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-bold shrink-0 transition-colors ";
            
            if (!answered) {
              btnClass += "bg-[#1c2440] border-[#252f50] text-slate-300 hover:border-teal-400 hover:text-white";
              letterClass += "bg-[#252f50] text-slate-400";
            } else {
              if (isCorrect) {
                btnClass += "bg-teal-400/10 border-teal-400 text-white";
                letterClass += "bg-teal-400 text-slate-900";
              } else if (isSelected) {
                btnClass += "bg-rose-400/10 border-rose-400 text-slate-400";
                letterClass += "bg-rose-400 text-white";
              } else {
                btnClass += "bg-[#1c2440] border-[#252f50] text-slate-500 opacity-50";
                letterClass += "bg-[#252f50] text-slate-600";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={answered}
                className={btnClass}
              >
                <div className={letterClass}>
                  {['A', 'B', 'C', 'D'][idx]}
                </div>
                {opt}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`mt-6 p-4 rounded-xl text-sm leading-relaxed border animate-in fade-in slide-in-from-top-2 ${
            selectedOption === currentQ.ans 
              ? 'bg-teal-400/10 border-teal-400/30 text-teal-100' 
              : 'bg-rose-400/10 border-rose-400/30 text-rose-100'
          }`}>
            <span className="font-bold mr-2">
              {selectedOption === currentQ.ans ? '✓ Correct!' : '✗ Incorrect.'}
            </span>
            {currentQ.exp}
          </div>
        )}

        {answered && (
          <button
            onClick={nextQuestion}
            className="mt-6 px-8 py-3 rounded-xl bg-teal-400 text-slate-900 font-bold hover:bg-teal-300 transition-colors"
          >
            {qIdx < INSTRUMENT_QUIZ.length - 1 ? 'Next Question →' : 'See Results'}
          </button>
        )}
      </div>
    </div>
  );
}
