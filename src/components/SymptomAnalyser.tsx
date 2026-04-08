import { useState, useEffect, useRef } from 'react';
import { Activity, BookOpen, FileText, PieChart, AlertCircle, Info, RefreshCw } from 'lucide-react';
import { ImageUploader } from './ImageUploader';

export function SymptomAnalyser() {
  const [inputText, setInputText] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const analyzingRef = useRef(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'analyzer' | 'theory'>('analyzer');

  useEffect(() => {
    console.log('Images state changed in SymptomAnalyser:', images);
    if (images.length > 0) {
      const timer = setTimeout(() => {
        if (!analyzingRef.current) {
          console.log('Auto-triggering analysis after image upload...');
          analyze();
        }
      }, 1500); // Wait 1.5s to allow for multiple rapid uploads
      return () => clearTimeout(timer);
    }
  }, [images]);

  const b64 = (f: File) => new Promise<string>((r, j) => {
    const x = new FileReader();
    x.onload = () => r(x.result as string);
    x.onerror = j;
    x.readAsDataURL(f);
  });

  const reset = () => {
    setInputText('');
    setImages([]);
    setResult(null);
    setError(null);
  };

  const analyze = async () => {
    if (analyzingRef.current) {
      console.log('Already analyzing, skipping...');
      return;
    }
    console.log('Analyzing...', { inputText, imagesCount: images.length });
    const trimmedText = inputText.trim();
    if (!trimmedText && images.length === 0) return;
    
    setAnalyzing(true);
    analyzingRef.current = true;
    setResult(null);
    setError(null);

    try {
      const imgs = await Promise.all(images.map(async f => {
        console.log('Processing image:', f.name, f.type);
        return {
          media_type: f.type,
          data: (await b64(f)).split(',')[1]
        };
      }));
      console.log('Images processed:', imgs.length);

      const resp = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inputText: trimmedText,
          images: imgs
        })
      });

      if (!resp.ok) {
        const errorData = await resp.text();
        console.error('API error:', errorData);
        throw new Error(errorData);
      }
      
      const data = await resp.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unknown error occurred during analysis.');
    } finally {
      setAnalyzing(false);
      analyzingRef.current = false;
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono tracking-widest uppercase mb-4">
          <Activity size={14} /> Clinical Case Analysis
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-black text-white mb-4">
          Miasmatic <span className="text-purple-400">Analyser</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Evaluate clinical cases based on Dr. Hahnemann's theory of Chronic Diseases. 
          Identify the root miasm (Psora, Sycosis, Syphilis, Tubercular) preventing radical cure.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="bg-[#161d33] p-1 rounded-xl border border-[#252f50] inline-flex">
          <button 
            onClick={() => setActiveTab('analyzer')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'analyzer' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            <FileText size={16} /> Case Analyser
          </button>
          <button 
            onClick={() => setActiveTab('theory')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'theory' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            <BookOpen size={16} /> Hahnemannian Theory
          </button>
        </div>
      </div>

      {activeTab === 'analyzer' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-[#111120] border border-[#252f50] rounded-2xl p-6 flex flex-col h-[600px]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif text-xl font-bold text-white">Case Record</h3>
            </div>
            
            <ImageUploader onImagesChange={setImages} />
            
            <textarea 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste patient case history, symptoms, and modalities here..."
              className="flex-1 w-full bg-[#0a0a12] border border-[#252f50] rounded-xl p-4 text-slate-300 text-sm font-mono focus:outline-none focus:border-purple-500 transition-colors resize-none mb-4 mt-4"
            />
            
            <div className="flex gap-2 mb-2">
              <button 
                onClick={() => {
                  console.log('Button clicked, analyzing:', analyzing, 'inputText:', inputText, 'imagesCount:', images.length);
                  analyze();
                }}
                disabled={analyzing || (!inputText && images.length === 0)}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-teal-400 text-white font-bold font-sans hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg"
              >
                {analyzing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analysing...
                  </>
                ) : 'Analyse Miasmatic Totality →'}
              </button>
              <button 
                onClick={analyze}
                disabled={analyzing || (!inputText && images.length === 0)}
                className="py-4 px-4 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                title="Refresh Analysis"
              >
                <RefreshCw size={20} />
              </button>
            </div>
            <button 
              onClick={reset}
              className="w-full py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-500 text-xs font-mono hover:bg-slate-800 transition-colors"
            >
              Clear Case
            </button>
          </div>

          {/* Results Section */}
          <div className="bg-[#111120] border border-[#252f50] rounded-2xl p-6 h-[600px] overflow-y-auto custom-scrollbar">
            {!result && !analyzing && !error && (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                <PieChart size={48} className="opacity-20" />
                <p className="font-serif italic text-lg">Awaiting case data for analysis...</p>
              </div>
            )}

            {error && !analyzing && (
              <div className="h-full flex flex-col items-center justify-center text-red-400 space-y-4 p-6 text-center">
                <AlertCircle size={48} className="opacity-50" />
                <h3 className="font-bold text-lg">Analysis Failed</h3>
                <p className="text-sm text-red-300/80 max-w-md break-words">{error}</p>
                <p className="text-xs text-slate-500 mt-4">Please check your API key configuration in the AI Studio Secrets panel.</p>
              </div>
            )}

            {analyzing && (
              <div className="h-full flex flex-col items-center justify-center text-purple-400 space-y-6">
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 border-4 border-purple-500/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <div className="font-mono text-sm animate-pulse tracking-widest">TRACING MIASMATIC ROOTS...</div>
              </div>
            )}

            {result && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                {result.predominant_miasm && (
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4 text-center">
                    <h4 className="text-purple-400 text-xs font-mono tracking-widest uppercase mb-1">Predominant Miasm</h4>
                    <div className="text-2xl font-serif font-bold text-white">{result.predominant_miasm}</div>
                  </div>
                )}
                
                {result.general_symptoms && result.general_symptoms.length > 0 && (
                  <div className="bg-[#161d33] border border-[#252f50] rounded-xl p-4">
                    <h4 className="text-slate-400 text-xs font-mono tracking-widest uppercase mb-3">General Symptoms</h4>
                    <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                      {result.general_symptoms.map((sym: string, i: number) => (
                        <li key={i}>{sym}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.modalities && (result.modalities.aggravations?.length > 0 || result.modalities.ameliorations?.length > 0) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.modalities.aggravations?.length > 0 && (
                      <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
                        <h4 className="text-red-400 text-xs font-mono tracking-widest uppercase mb-3">Aggravations (<span className="text-lg leading-none align-middle">&lt;</span>)</h4>
                        <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                          {result.modalities.aggravations.map((sym: string, i: number) => (
                            <li key={i}>{sym}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {result.modalities.ameliorations?.length > 0 && (
                      <div className="bg-teal-500/5 border border-teal-500/20 rounded-xl p-4">
                        <h4 className="text-teal-400 text-xs font-mono tracking-widest uppercase mb-3">Ameliorations (<span className="text-lg leading-none align-middle">&gt;</span>)</h4>
                        <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                          {result.modalities.ameliorations.map((sym: string, i: number) => (
                            <li key={i}>{sym}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {result.peculiar_symptoms && result.peculiar_symptoms.length > 0 && (
                  <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
                    <h4 className="text-amber-400 text-xs font-mono tracking-widest uppercase mb-3">Peculiar / Rare Symptoms</h4>
                    <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                      {result.peculiar_symptoms.map((sym: string, i: number) => (
                        <li key={i}>{sym}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.concomitant_symptoms && result.concomitant_symptoms.length > 0 && (
                  <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4">
                    <h4 className="text-blue-400 text-xs font-mono tracking-widest uppercase mb-3">Concomitant Symptoms</h4>
                    <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                      {result.concomitant_symptoms.map((sym: string, i: number) => (
                        <li key={i}>{sym}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.pointers && (
                  <div className="overflow-x-auto bg-[#0a0a12] rounded-xl border border-[#252f50]">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#252f50] text-slate-400 font-mono text-xs uppercase tracking-wider bg-[#111120]">
                          <th className="py-3 px-4 font-medium">Pointer</th>
                          <th className="py-3 px-4 font-medium">Observation</th>
                          <th className="py-3 px-4 font-medium">Miasmatic Affinity</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#252f50]">
                        {result.pointers.map((p: any, i: number) => (
                          <tr key={i} className="hover:bg-[#161d33]/50 transition-colors">
                            <td className="py-3 px-4 font-medium text-purple-300 whitespace-nowrap align-top">{p.pointer}</td>
                            <td className="py-3 px-4 text-slate-300 align-top">{p.observation}</td>
                            <td className="py-3 px-4 text-teal-300 align-top font-medium">{p.miasmatic_affinity}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                
                {/* Fallback for raw JSON if the model doesn't follow the schema perfectly */}
                {!result.pointers && (
                  <pre className="text-xs text-slate-300 whitespace-pre-wrap bg-[#0a0a12] p-4 rounded-xl border border-[#252f50]">{JSON.stringify(result, null, 2)}</pre>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'theory' && (
        <div className="bg-[#111120] border border-[#252f50] rounded-2xl p-8 animate-in fade-in slide-in-from-bottom-4">
          <div className="max-w-3xl mx-auto space-y-8">
            
            <div className="text-center border-b border-[#252f50] pb-8">
              <h3 className="text-3xl font-serif font-bold text-white mb-3">The Roots of Chronic Disease</h3>
              <p className="text-slate-400 italic">Visualizing the Miasmatic Relationships</p>
            </div>

            {/* Miasm Flowchart */}
            <div className="bg-[#0a0a12] p-6 rounded-2xl border border-[#252f50]">
              <svg viewBox="0 0 600 350" className="w-full h-auto">
                {/* Connections */}
                <line x1="300" y1="60" x2="150" y2="200" stroke="#252f50" strokeWidth="3" />
                <line x1="300" y1="60" x2="450" y2="200" stroke="#252f50" strokeWidth="3" />
                <line x1="150" y1="200" x2="300" y2="200" stroke="#252f50" strokeWidth="2" strokeDasharray="6 6" />
                <line x1="300" y1="200" x2="450" y2="200" stroke="#252f50" strokeWidth="2" strokeDasharray="6 6" />

                {/* Nodes */}
                <circle cx="300" cy="60" r="45" fill="#161d33" stroke="#60a5fa" strokeWidth="3" />
                <text x="300" y="65" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">Psora</text>

                <circle cx="150" cy="200" r="45" fill="#161d33" stroke="#fbbf24" strokeWidth="3" />
                <text x="150" y="205" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">Sycosis</text>

                <circle cx="450" cy="200" r="45" fill="#161d33" stroke="#f43f5e" strokeWidth="3" />
                <text x="450" y="205" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">Syphilis</text>

                <circle cx="300" cy="200" r="35" fill="#161d33" stroke="#2dd4bf" strokeWidth="3" />
                <text x="300" y="205" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Tubercular</text>
              </svg>
              <div className="flex justify-center gap-6 mt-4 text-xs font-mono text-slate-500">
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-400"></div> Primary</span>
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-400"></div> Infiltrative</span>
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-400"></div> Destructive</span>
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-teal-400"></div> Bridge</span>
              </div>
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 font-serif font-bold">1</div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-white mb-2">The Failure of Standard Treatment</h4>
                  <p>Hahnemann observed that despite the best diet, a robust constitution, and a healthy lifestyle, true chronic diseases could not be cured. They unfolded into new and worse symptoms, leading inevitably to further aggravation. The law of similars was not at fault; rather, the defect lay in not ascertaining the totality of symptoms on a broader, historical basis.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 font-serif font-bold">2</div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-white mb-2">The "Disease Per Se"</h4>
                  <p>He realized that the recurring fragments of disease appearing in various forms are actually the varied expressions of one continuous, progressive disease process. The homoeopathic physician must not treat these separate manifestations as well-defined, independent diseases, but must uncover the "unknown primitive malady."</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 font-serif font-bold">3</div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-white mb-2">The Discovery of Miasms</h4>
                  <p>The term <em>miasm</em> comes from Greek, meaning "pollution" or "taint." Hahnemann found that the obstacle to cure often lay in a former eruption of the itch (Psora) which had been suppressed. He identified three primary roots:</p>
                  <ul className="mt-3 space-y-3">
                    <li className="bg-[#161d33] p-3 rounded-lg border border-[#252f50]">
                      <strong className="text-blue-400 block mb-1">Psora (The Original Root)</strong>
                      The oldest, most universal, and most destructive chronic miasm. It is the mother of all thousands of incredibly various chronic diseases.
                    </li>
                    <li className="bg-[#161d33] p-3 rounded-lg border border-[#252f50]">
                      <strong className="text-amber-400 block mb-1">Sycosis (The Fig-Wart Disease)</strong>
                      Originating from suppressed gonorrheal infections, characterized by infiltrations, fixed ideas, and pelvic/joint affinities.
                    </li>
                    <li className="bg-[#161d33] p-3 rounded-lg border border-[#252f50]">
                      <strong className="text-rose-400 block mb-1">Syphilis (The Venereal Disease)</strong>
                      Characterized by destruction, ulceration, and bone affections.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 font-serif font-bold">4</div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-white mb-2">The Tubercular Miasm</h4>
                  <p>Later homoeopaths (like Hering, Kent, and Roberts) perceived the Tubercular miasm as a combination of Psoric and Syphilitic traits. It explains recurrent respiratory conditions (like asthma and bronchitis) where isolated acute attacks can be cured, but recurrence cannot be prevented without anti-miasmatic treatment.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-purple-500/5 border border-purple-500/20 rounded-xl text-center">
              <AlertCircle className="mx-auto text-purple-400 mb-3" size={24} />
              <p className="text-sm text-purple-200 italic">
                "Until the root is taken out, it will continue to produce weeds in different parts of the patient's body. A spontaneous recovery of chronic cases can never occur."
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
