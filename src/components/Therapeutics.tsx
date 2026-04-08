import { useState } from 'react';
import { remedies } from '../data';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function Therapeutics() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-4 mb-12">
        <div className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-teal-400/20 to-purple-400/20 border border-teal-400/30 text-teal-300 text-xs font-mono uppercase tracking-widest">
          🩺 Homoeopathic Study Bot
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-black bg-clip-text text-transparent bg-gradient-to-br from-white to-purple-400">
          Meniere's Disease<br />Therapeutic Algorithm
        </h2>
        <p className="text-slate-400 italic">Dr. A.G. Badami · M.D (Hom) · Dept of Surgery</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {remedies.map((remedy, idx) => {
          const isExpanded = expandedCard === idx;
          return (
            <div 
              key={idx}
              onClick={() => setExpandedCard(isExpanded ? null : idx)}
              className={`relative overflow-hidden rounded-2xl bg-[#1a1830] border border-[#2e2b4a] p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/20 ${isExpanded ? 'border-purple-500/50' : ''}`}
            >
              {/* Top gradient bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${remedy.gradient}`} />
              
              {/* Image Section */}
              <div className="w-full h-32 overflow-hidden rounded-xl mb-4 relative">
                <img 
                  src={remedy.img} 
                  alt={remedy.name} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity" 
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex justify-between items-start mb-4">
                <h3 className={`font-serif text-2xl font-bold ${remedy.color}`}>
                  {remedy.name}
                </h3>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${remedy.bg} ${remedy.color}`}>
                  {remedy.priority}
                </span>
              </div>

              <ul className="space-y-2 mb-4">
                {remedy.symptoms.slice(0, 3).map((sym, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300 border-b border-white/5 pb-2">
                    <span className="text-purple-400 text-[10px] mt-1">◆</span>
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>

              <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                  <ul className="space-y-2 pt-2">
                    {remedy.symptoms.slice(3).map((sym, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300 border-b border-white/5 pb-2">
                        <span className="text-purple-400 text-[10px] mt-1">◆</span>
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex justify-center text-slate-500">
                {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
