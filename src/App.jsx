import { useRef } from 'react';
import Hero from './components/Hero';
import TeamAnalyzer from './components/TeamAnalyzer';

export default function App() {
  const analyzerRef = useRef(null);

  function handleAnalyze(teamId) {
    analyzerRef.current?.analyze(teamId);
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  return (
    <div className="min-h-screen bg-[#0a0e0a] text-white relative overflow-x-hidden">

      {/* GRID BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,135,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,135,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* HEADER */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-[#1f2e1f]">
        <div className="font-display text-3xl tracking-widest text-green-400"
          style={{ textShadow: '0 0 20px rgba(0,255,135,0.4)' }}>
          Squad<span className="text-white">IQ</span>
        </div>
        <div className="bg-green-400/10 border border-green-400/30 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full tracking-widest uppercase">
          ⚡ Live Data
        </div>
      </header>

      {/* HERO + INPUT */}
      <Hero onAnalyze={handleAnalyze} />

      {/* RESULTS */}
      <div id="results">
        <TeamAnalyzer ref={analyzerRef} />
      </div>

      {/* FEATURES SECTION */}
      <section className="relative z-10 max-w-5xl mx-auto px-5 py-20">
        <div className="text-xs font-bold tracking-[4px] text-gray-600 uppercase text-center mb-10">
          What SquadIQ Does For You
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(f => (
            <div key={f.title} className="bg-[#141c14] border border-[#1f2e1f] rounded-xl p-6">
              <div className="text-3xl mb-4">{f.icon}</div>
              <div className="font-semibold text-sm mb-2">
                {f.title}{' '}
                <span className={`text-xs font-bold tracking-widest ${f.pro ? 'text-yellow-400' : 'text-green-400'}`}>
                  {f.pro ? 'PRO' : 'FREE'}
                </span>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 text-center py-10 border-t border-[#1f2e1f] text-gray-700 text-xs">
        SquadIQ — Built for FPL managers who want the edge. Data from the official FPL API.
      </footer>
    </div>
  );
}

const FEATURES = [
  { icon: '🎯', title: 'Captain Optimizer', desc: 'Ranks every player in your squad by form, fixtures, and home advantage.', pro: false },
  { icon: '📅', title: 'Fixture View', desc: 'Color-coded fixture difficulty for the next 6 gameweeks. Know who to hold.', pro: false },
  { icon: '🔄', title: 'Transfer Optimizer', desc: 'AI-recommended transfers within your budget. Know exactly who to bring in.', pro: true },
  { icon: '🏆', title: 'Wildcard Planner', desc: 'Planning a wildcard? We build your optimal 15-man squad from scratch.', pro: true },
];