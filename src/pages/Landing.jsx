import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  function handleAnalyze(id) {
    navigate(`/squad/${id}`);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e0a', color: '#e8f0e8', fontFamily: 'DM Sans, sans-serif', overflowX: 'hidden' }}>

      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, backgroundImage: 'linear-gradient(rgba(0,255,135,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,135,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* HEADER */}
      <header style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 48px', borderBottom: '1px solid #1f2e1f' }}>
        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px', letterSpacing: '4px', color: '#00FF87' }}>
          Squad<span style={{ color: '#e8f0e8' }}>IQ</span>
        </div>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <a href="#features" style={{ color: '#7a9a7a', fontSize: '13px', textDecoration: 'none' }}>Features</a>
          <a href="#pricing" style={{ color: '#7a9a7a', fontSize: '13px', textDecoration: 'none' }}>Pricing</a>
          <button style={{ background: '#00FF87', color: '#0a0e0a', border: 'none', padding: '8px 20px', borderRadius: '8px', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>
            Get Pro
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section style={{ textAlign: 'center', padding: '100px 20px 60px', position: 'relative', zIndex: 10 }}>
        <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#00FF87', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '24px' }}>
          FPL Intelligence Engine
        </div>
        <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(60px, 12vw, 120px)', lineHeight: '0.9', marginBottom: '32px', letterSpacing: '2px' }}>
          Stop <span style={{ color: '#00FF87' }}>Guessing.</span>
          <br />Start Winning.
        </h1>
        <p style={{ color: '#7a9a7a', fontSize: '17px', maxWidth: '520px', margin: '0 auto 48px', lineHeight: '1.6', fontWeight: 300 }}>
          Enter your FPL Team ID. Get your captain pick, squad analysis, and fixture view — powered by live data. Free every gameweek.
        </p>

        <form onSubmit={e => { e.preventDefault(); const id = e.target.teamId.value.trim(); if (id) handleAnalyze(id); }} style={{ maxWidth: '560px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '10px', background: '#141c14', border: '1px solid #1f2e1f', borderRadius: '12px', padding: '8px 8px 8px 20px' }}>
            <input
              name="teamId"
              type="number"
              placeholder="Enter your FPL Team ID..."
              min="1"
              style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: 'white', fontFamily: 'DM Mono, monospace', fontSize: '15px' }}
            />
            <button type="submit" style={{ background: '#00FF87', color: '#0a0e0a', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 700, fontSize: '14px', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Analyze Squad →
            </button>
          </div>
        </form>
        <p style={{ marginTop: '12px', fontSize: '12px', color: '#4a6a4a' }}>
          Find your Team ID in your FPL profile URL
        </p>
      </section>

      {/* PITCH */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '480px', margin: '-10px auto 0', padding: '0 48px' }}>
        <PitchGraphic />
      </div>

      {/* STATS */}
      <section style={{ position: 'relative', zIndex: 10, maxWidth: '1100px', margin: '0 auto', padding: '60px 48px 60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', borderRadius: '16px', overflow: 'hidden', border: '1px solid #1f2e1f' }}>
          {[
            { val: '13M+', label: 'FPL managers worldwide' },
            { val: 'GW1', label: 'Free full trial — no card needed' },
            { val: '£3.99', label: 'Per month for Pro access' },
          ].map((s, i) => (
            <div key={i} style={{ padding: '32px', background: 'rgba(255,255,255,0.01)', borderRight: i < 2 ? '1px solid #1f2e1f' : 'none', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '44px', color: '#00FF87', lineHeight: 1, marginBottom: '6px' }}>{s.val}</div>
              <div style={{ fontSize: '12px', color: '#7a9a7a' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ position: 'relative', zIndex: 10, maxWidth: '1100px', margin: '0 auto', padding: '0 48px 100px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#00FF87', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '16px' }}>
            Built for serious managers
          </div>
          <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '52px', letterSpacing: '2px', lineHeight: 1 }}>
            Every tool you need to win
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {FEATURES.map((f, i) => (
            <div key={f.title} style={{ background: '#0d130d', border: '1px solid #1a271a', borderRadius: '16px', padding: '36px', position: 'relative', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '28px' }}>
                <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '48px', lineHeight: 1, color: f.pro ? 'rgba(255,215,0,0.12)' : 'rgba(0,255,135,0.12)' }}>
                  0{i + 1}
                </div>
                <div style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '10px', fontWeight: 700, letterSpacing: '1.5px', background: f.pro ? 'rgba(255,215,0,0.08)' : 'rgba(0,255,135,0.08)', border: `1px solid ${f.pro ? 'rgba(255,215,0,0.2)' : 'rgba(0,255,135,0.2)'}`, color: f.pro ? '#FFD700' : '#00FF87' }}>
                  {f.pro ? 'PRO' : 'FREE'}
                </div>
              </div>
              <div style={{ fontWeight: 700, fontSize: '18px', marginBottom: '10px', color: '#fff' }}>{f.title}</div>
              <div style={{ fontSize: '13px', color: '#7a9a7a', lineHeight: '1.7', flex: 1 }}>{f.desc}</div>
              <div style={{ position: 'absolute', bottom: 0, left: '36px', right: '36px', height: '1px', background: f.pro ? 'linear-gradient(90deg, transparent, rgba(255,215,0,0.2), transparent)' : 'linear-gradient(90deg, transparent, rgba(0,255,135,0.2), transparent)' }} />
            </div>
          ))}
        </div>
      </section>

      <footer style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '32px 20px', borderTop: '1px solid #1f2e1f', color: '#4a6a4a', fontSize: '12px' }}>
        SquadIQ — Built for FPL managers who want the edge · Data from the official FPL API
      </footer>
    </div>
  );
}

function PitchGraphic() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', opacity: 0.1 }}>
      <rect x="10" y="10" width="380" height="240" rx="4" fill="none" stroke="#00FF87" strokeWidth="1.5"/>
      <line x1="200" y1="10" x2="200" y2="250" stroke="#00FF87" strokeWidth="1"/>
      <circle cx="200" cy="130" r="35" fill="none" stroke="#00FF87" strokeWidth="1"/>
      <circle cx="200" cy="130" r="2" fill="#00FF87"/>
      <rect x="10" y="75" width="70" height="110" fill="none" stroke="#00FF87" strokeWidth="1"/>
      <rect x="10" y="100" width="25" height="60" fill="none" stroke="#00FF87" strokeWidth="1"/>
      <rect x="320" y="75" width="70" height="110" fill="none" stroke="#00FF87" strokeWidth="1"/>
      <rect x="365" y="100" width="25" height="60" fill="none" stroke="#00FF87" strokeWidth="1"/>
      <circle cx="70" cy="130" r="2" fill="#00FF87"/>
      <circle cx="330" cy="130" r="2" fill="#00FF87"/>
    </svg>
  );
}

const FEATURES = [
  { title: 'Captain Optimizer', desc: 'Every gameweek we rank your squad by form, fixture difficulty, and home advantage — and surface your best captain pick with full reasoning.', pro: false },
  { title: 'Fixture Difficulty View', desc: 'Six gameweeks of color-coded fixture data for every player in your squad. See who to hold and who to sell before anyone else does.', pro: false },
  { title: 'Transfer Optimizer', desc: 'Tell us your budget and free transfers. We calculate the exact moves that maximize your points potential this gameweek.', pro: true },
  { title: 'Wildcard Planner', desc: 'Using your wildcard? Input your budget and formation — we build the statistically optimal 15-man squad from every available player.', pro: true },
];
