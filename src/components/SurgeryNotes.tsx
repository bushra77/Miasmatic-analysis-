export function SurgeryNotes() {
  return (
    <div className="max-w-5xl mx-auto space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0d0d20] via-[#0a1628] to-[#120a1e] border border-teal-500/30 p-10 md:p-16">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <div className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-mono tracking-widest uppercase mb-6">
            SBB's Manual of Surgery · Section 2
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black text-white leading-tight mb-4">
            Intestinal Obstruction<br /><span className="text-teal-400">&</span> Appendix
          </h1>
          <p className="text-slate-400 italic text-lg mb-8">Chapter 46 & 47 — Complete Notes with Flowcharts</p>
          
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-amber-400 font-mono text-xs">Ch 46 · Intestinal Obstruction</span>
            <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-amber-400 font-mono text-xs">Ch 47 · Appendix & Appendicitis</span>
          </div>
        </div>
      </div>

      {/* Chapter 46 */}
      <div className="space-y-8">
        <div className="flex items-center gap-6 border-b-2 border-[#1e1e35] pb-4">
          <span className="font-serif text-6xl font-black text-teal-500/20 leading-none">46</span>
          <h2 className="font-serif text-3xl font-bold text-white">Intestinal <span className="text-teal-400">Obstruction</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-serif text-xl font-bold text-amber-400 flex items-center gap-4">
              📋 Classification
              <div className="flex-1 h-px bg-gradient-to-r from-amber-400/40 to-transparent" />
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#111120] border border-[#1e1e35] rounded-xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-teal-400" />
                <h4 className="font-mono text-xs tracking-widest uppercase text-teal-400 font-bold mb-4">Classification I — Aetiopathology</h4>
                <div className="space-y-4 text-sm text-slate-300">
                  <div><strong className="text-teal-400">Outside wall:</strong> Hernia 25%, Adhesions 40%, Volvulus, Intussusception</div>
                  <div><strong className="text-teal-400">In wall:</strong> TB stricture, Crohn's, Malignancy</div>
                  <div><strong className="text-teal-400">In lumen:</strong> Gallstones, Roundworm, Inspissated faeces, Meconium ileus</div>
                </div>
              </div>

              <div className="bg-[#111120] border border-[#1e1e35] rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
                <h4 className="font-mono text-xs tracking-widest uppercase text-amber-400 font-bold mb-4">Classification II — Type</h4>
                <div className="space-y-3 text-sm">
                  <div><div className="text-amber-400 font-bold">Acute</div><div className="text-slate-400">Common in small bowel</div></div>
                  <div><div className="text-amber-400 font-bold">Chronic</div><div className="text-slate-400">—</div></div>
                  <div><div className="text-amber-400 font-bold">Acute on Chronic</div><div className="text-slate-400">Common in large bowel</div></div>
                  <div><div className="text-amber-400 font-bold">Closed Loop</div><div className="text-slate-400">Both entry & exit obstructed</div></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <img 
              src="https://images.unsplash.com/photo-1530497610245-94d3c76cda28?auto=format&fit=crop&q=80&w=800" 
              alt="Intestinal Obstruction" 
              className="w-full h-full object-cover rounded-2xl opacity-60 hover:opacity-90 transition-opacity"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="bg-amber-400/5 border border-amber-400/20 border-l-4 border-l-amber-400 rounded-lg p-4 text-sm text-slate-200">
          <strong className="text-amber-400">⚡ Key Facts:</strong> Adhesions (40%) = commonest cause today. 80% obstruction in small bowel. 70–80% large bowel obstruction = malignancy. Mortality 3% without strangulation; higher with strangulation.
        </div>

        {/* Clinical Features */}
        <div className="space-y-6 pt-8">
          <h3 className="font-serif text-xl font-bold text-amber-400 flex items-center gap-4">
            🩺 Clinical Features
            <div className="flex-1 h-px bg-gradient-to-r from-amber-400/40 to-transparent" />
          </h3>

          <div className="bg-gradient-to-br from-purple-500/10 to-teal-500/10 border border-purple-500/30 rounded-xl p-6 mb-6">
            <div className="font-serif text-3xl font-black text-purple-400 tracking-[0.2em] mb-2">V D C C</div>
            <div className="text-xs text-slate-400 mb-4">Cardinal features of intestinal obstruction</div>
            <div className="space-y-1 text-sm text-slate-300">
              <div><span className="text-purple-400 font-bold mr-2">V</span>omiting</div>
              <div><span className="text-purple-400 font-bold mr-2">D</span>istension</div>
              <div><span className="text-purple-400 font-bold mr-2">C</span>olicky abdominal pain</div>
              <div><span className="text-purple-400 font-bold mr-2">C</span>onstipation (absolute — no faeces, no flatus)</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#111120] border border-[#1e1e35] rounded-xl p-5 relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-teal-400" />
              <h4 className="font-mono text-xs tracking-widest uppercase text-teal-400 font-bold mb-4">High Jejunal</h4>
              <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside marker:text-teal-400/50">
                <li>NO distension (scaphoid)</li>
                <li>Severe bilious vomiting</li>
                <li>No peristalsis</li>
                <li>No constipation initially</li>
              </ul>
            </div>
            <div className="bg-[#111120] border border-[#1e1e35] rounded-xl p-5 relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
              <h4 className="font-mono text-xs tracking-widest uppercase text-amber-400 font-bold mb-4">Ileal Obstruction</h4>
              <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside marker:text-amber-400/50">
                <li>Central moderate distension</li>
                <li>Bilious → faeculent vomiting</li>
                <li>Intermittent colicky pain</li>
                <li className="text-amber-400 font-bold">Step ladder peristalsis</li>
              </ul>
            </div>
            <div className="bg-[#111120] border border-[#1e1e35] rounded-xl p-5 relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-rose-400" />
              <h4 className="font-mono text-xs tracking-widest uppercase text-rose-400 font-bold mb-4">Low/Colonic</h4>
              <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside marker:text-rose-400/50">
                <li>Marked enormous distension</li>
                <li className="text-rose-400 font-bold">Constipation to begin with</li>
                <li>Late faeculent vomiting</li>
                <li>Peristalsis — right to left</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter 47 */}
      <div className="space-y-8 pt-12">
        <div className="flex items-center gap-6 border-b-2 border-[#1e1e35] pb-4">
          <span className="font-serif text-6xl font-black text-rose-500/20 leading-none">47</span>
          <h2 className="font-serif text-3xl font-bold text-white">Appendix & <span className="text-rose-400">Appendicitis</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <img 
              src="https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=800" 
              alt="Appendicitis" 
              className="w-full h-full object-cover rounded-2xl opacity-60 hover:opacity-90 transition-opacity"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-serif text-xl font-bold text-rose-400 flex items-center gap-4">
              🔥 Acute Appendicitis
              <div className="flex-1 h-px bg-gradient-to-r from-rose-400/40 to-transparent" />
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#111120] border border-[#1e1e35] rounded-xl p-6 relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-rose-400" />
                <h4 className="font-mono text-xs tracking-widest uppercase text-rose-400 font-bold mb-4">Aetiology</h4>
                <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside marker:text-rose-400/50">
                  <li>Common in young males</li>
                  <li>Less fibre diet increases chance</li>
                  <li>Seasonal variation — May & August</li>
                  <li className="text-rose-400 font-bold">Faecolith = most common cause</li>
                  <li>Organisms: E.coli (85%), enterococci</li>
                </ul>
              </div>

              <div className="bg-[#111120] border border-[#1e1e35] rounded-xl p-6 relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
                <h4 className="font-mono text-xs tracking-widest uppercase text-amber-400 font-bold mb-4">Clinical Features</h4>
                <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside marker:text-amber-400/50">
                  <li>Pain: periumbilical → shifts to RIF</li>
                  <li>Nausea & vomiting</li>
                  <li>Tenderness at McBurney's point</li>
                  <li>Rebound tenderness</li>
                  <li>Rovsing's sign (LIF pressure → RIF pain)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#111120] border border-[#1e1e35] rounded-xl p-6 relative mt-6">
          <div className="absolute top-0 left-0 right-0 h-1 bg-purple-400" />
          <h4 className="font-mono text-xs tracking-widest uppercase text-purple-400 font-bold mb-4">Alvarado Scoring System (MANTRELS)</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-slate-300">
            <div className="flex justify-between border-b border-white/5 py-2"><span>Migrating pain (RIF)</span><span className="text-amber-400 font-mono font-bold bg-amber-400/10 px-2 rounded">1</span></div>
            <div className="flex justify-between border-b border-white/5 py-2"><span>Anorexia</span><span className="text-amber-400 font-mono font-bold bg-amber-400/10 px-2 rounded">1</span></div>
            <div className="flex justify-between border-b border-white/5 py-2"><span>Nausea & Vomiting</span><span className="text-amber-400 font-mono font-bold bg-amber-400/10 px-2 rounded">1</span></div>
            <div className="flex justify-between border-b border-white/5 py-2"><span>Tenderness in RIF</span><span className="text-amber-400 font-mono font-bold bg-amber-400/10 px-2 rounded">2</span></div>
            <div className="flex justify-between border-b border-white/5 py-2"><span>Rebound tenderness</span><span className="text-amber-400 font-mono font-bold bg-amber-400/10 px-2 rounded">1</span></div>
            <div className="flex justify-between border-b border-white/5 py-2"><span>Elevated temperature</span><span className="text-amber-400 font-mono font-bold bg-amber-400/10 px-2 rounded">1</span></div>
            <div className="flex justify-between border-b border-white/5 py-2"><span>Leucocytosis (&gt;10,000)</span><span className="text-amber-400 font-mono font-bold bg-amber-400/10 px-2 rounded">2</span></div>
            <div className="flex justify-between border-b border-white/5 py-2"><span>Shift to left</span><span className="text-amber-400 font-mono font-bold bg-amber-400/10 px-2 rounded">1</span></div>
          </div>
        </div>
      </div>

    </div>
  );
}
