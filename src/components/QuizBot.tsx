import { useState } from 'react';
import { quizQuestions } from '../data';

export function QuizBot() {
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQ = quizQuestions[qIndex];
  const progress = ((qIndex) / quizQuestions.length) * 100;

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setAnswered(true);
    setSelectedOption(idx);
    if (idx === currentQ.answer) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (qIndex < quizQuestions.length - 1) {
      setQIndex(qIndex + 1);
      setAnswered(false);
      setSelectedOption(null);
    } else {
      // Reset
      setQIndex(0);
      setScore(0);
      setAnswered(false);
      setSelectedOption(null);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[#1a1830] border border-[#2e2b4a] rounded-3xl p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-6 text-sm text-slate-400">
          <span>Question {qIndex + 1} of {quizQuestions.length}</span>
          <div className="font-mono text-amber-400 font-bold">Score: {score} / {answered ? qIndex + 1 : qIndex}</div>
        </div>

        <div className="h-1.5 w-full bg-[#2e2b4a] rounded-full mb-8 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-teal-400 to-purple-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <h3 className="text-2xl font-serif text-white leading-relaxed mb-8">
          {currentQ.q}
        </h3>

        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQ.answer;
            
            let btnClass = "w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center gap-4 font-sans text-sm ";
            
            if (!answered) {
              btnClass += "bg-[#211f35] border-[#2e2b4a] text-slate-200 hover:border-teal-400 hover:bg-teal-400/5";
            } else {
              if (isCorrect) {
                btnClass += "bg-emerald-400/10 border-emerald-400 text-emerald-400";
              } else if (isSelected) {
                btnClass += "bg-red-400/10 border-red-400 text-red-400";
              } else {
                btnClass += "bg-[#211f35] border-[#2e2b4a] text-slate-500 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={answered}
                className={btnClass}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                  answered && isCorrect ? 'bg-emerald-400/20 text-emerald-400' : 
                  answered && isSelected ? 'bg-red-400/20 text-red-400' : 
                  'bg-[#2e2b4a] text-slate-300'
                }`}>
                  {['A', 'B', 'C', 'D'][idx]}
                </div>
                {opt}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`mt-6 p-4 rounded-xl text-sm leading-relaxed border animate-in fade-in slide-in-from-top-2 ${
            selectedOption === currentQ.answer 
              ? 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400' 
              : 'bg-red-400/10 border-red-400/30 text-red-300'
          }`}>
            <span className="font-bold mr-2">
              {selectedOption === currentQ.answer ? '✅ Correct!' : '❌ Incorrect.'}
            </span>
            {currentQ.explanation}
          </div>
        )}

        {answered && (
          <button
            onClick={nextQuestion}
            className="mt-8 w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 to-teal-400 text-slate-900 font-bold font-sans hover:scale-[1.02] transition-transform"
          >
            {qIndex < quizQuestions.length - 1 ? 'Next Question →' : 'Restart Quiz ↺'}
          </button>
        )}
      </div>
    </div>
  );
}
