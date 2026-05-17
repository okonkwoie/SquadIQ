export default function Hero({ onAnalyze }) {
  function handleSubmit(e) {
    e.preventDefault();
    const id = e.target.teamId.value.trim();
    if (id) onAnalyze(id);
  }

  return (
    <section style={{ textAlign: 'center', padding: '80px 20px 60px', position: 'relative', zIndex: 10 }}>
      <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#00FF87', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '24px' }}>
        FPL Intelligence Engine
      </div>

      <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(60px, 12vw, 120px)', lineHeight: '0.9', marginBottom: '32px', letterSpacing: '2px' }}>
        Stop <span style={{ color: '#00FF87' }}>Guessing.</span>
        <br />Start Winning.
      </h1>

      <p style={{ color: '#7a9a7a', fontSize: '17px', maxWidth: '520px', margin: '0 auto 48px', lineHeight: '1.6', fontWeight: 300 }}>
        Enter your FPL Team ID. Get your captain pick, squad analysis,
        and fixture view powered by live data. Free every gameweek.
      </p>

      <form onSubmit={handleSubmit} style={{ maxWidth: '560px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '10px', background: '#141c14', border: '1px solid #1f2e1f', borderRadius: '12px', padding: '8px 8px 8px 20px' }}>
          <input
            name="teamId"
            type="number"
            placeholder="Enter your FPL Team ID..."
            min="1"
            style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: 'white', fontFamily: 'DM Mono, monospace', fontSize: '15px' }}
          />
          <button
            type="submit"
            style={{ background: '#00FF87', color: '#0a0e0a', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 700, fontSize: '14px', cursor: 'pointer', whiteSpace: 'nowrap' }}
          >
            Analyze Squad →
          </button>
        </div>
      </form>

      <p style={{ marginTop: '12px', fontSize: '12px', color: '#4a6a4a' }}>
        Find your Team ID in your FPL profile URL
      </p>
    </section>
  );
}
