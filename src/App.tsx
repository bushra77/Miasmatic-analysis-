import { useState } from 'react';
import { SurgeryNotes } from './components/SurgeryNotes';
import { SurgicalInstruments } from './components/SurgicalInstruments';
import { Therapeutics } from './components/Therapeutics';
import { QuizBot } from './components/QuizBot';
import { Flashcards } from './components/Flashcards';
import { SymptomAnalyser } from './components/SymptomAnalyser';
import { BookOpen, Stethoscope, BrainCircuit, Zap, Activity, Scissors } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('surgery');

  const tabs = [
    { id: 'surgery', label: 'Surgery Notes', icon: BookOpen },
    { id: 'instruments', label: 'Instruments', icon: Scissors },
    { id: 'therapeutics', label: 'Therapeutics', icon: Stethoscope },
    { id: 'quiz', label: 'Quiz Bot', icon: BrainCircuit },
    { id: 'flashcards', label: 'Flashcards', icon: Zap },
    { id: 'analyser', label: 'Symptom Analyser', icon: Activity },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a12] text-slate-200 font-sans selection:bg-teal-500/30">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0a12]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-purple-500 flex items-center justify-center text-white font-serif font-bold text-xl">
                H
              </div>
              <span className="font-serif font-bold text-xl text-white tracking-wide">
                Med<span className="text-teal-400">Study</span>
              </span>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-white/10 text-white shadow-sm' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    <Icon size={16} className={isActive ? 'text-teal-400' : ''} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
        
        {/* Mobile nav */}
        <div className="md:hidden flex overflow-x-auto px-4 py-3 gap-2 border-t border-white/5 no-scrollbar">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  isActive 
                    ? 'bg-white/10 text-white border border-white/10' 
                    : 'text-slate-400 bg-white/5 border border-transparent'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-teal-400' : ''} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {activeTab === 'surgery' && <SurgeryNotes />}
        {activeTab === 'instruments' && <SurgicalInstruments />}
        {activeTab === 'therapeutics' && <Therapeutics />}
        {activeTab === 'quiz' && <QuizBot />}
        {activeTab === 'flashcards' && <Flashcards />}
        {activeTab === 'analyser' && <SymptomAnalyser />}
      </main>
      
    </div>
  );
}
