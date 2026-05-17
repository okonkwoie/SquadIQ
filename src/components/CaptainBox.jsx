import { calcCaptainScore, getNextFixture, POSITION_MAP } from '../utils/fpl';

export default function CaptainBox({ players, teams, fixtures, nextEvent }) {
  const starting = players.filter(p => p.position_order <= 11);

  const candidates = [...starting]
    .map(p => {
      const nextFix = getNextFixture(p.team, fixtures);
      return { ...p, nextFix, score: calcCaptainScore(p, nextFix) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const deadline = nextEvent ? new Date(nextEvent.deadline_time) : null;
  const deadlineStr = deadline ? deadline.toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
  }) : null;

  return (
    <div style={{ background: 'linear-gradient(135deg, rgba(255,215,0,0.06), rgba(255,215,0,0.01))', border: '1px solid rgba(255,215,0,0.2)', borderRadius: '16px', padding: '28px 32px', marginBottom: '24px' }}>

      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
        <div>
          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#FFD700', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '4px' }}>
            ⚡ Captain Recommendations
          </div>
          {nextEvent && (
            <div style={{ fontSize: '12px', color: '#7a9a7a' }}>
              For <span style={{ color: '#e8f0e8', fontWeight: 600 }}>{nextEvent.name}</span>
              {deadlineStr && <span> · Deadline: <span style={{ color: '#FF4757' }}>{deadlineStr}</span></span>}
            </div>
          )}
        </div>
        <div style={{ fontSize: '11px', color: '#7a9a7a', background: 'rgba(0,255,135,0.06)', border: '1px solid rgba(0,255,135,0.15)', padding: '4px 12px', borderRadius: '20px' }}>
          ✓ Free every gameweek
        </div>
      </div>

      {/* Captain cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '20px' }}>
        {candidates.map((p, i) => (
          <CaptainCard key={p.id} player={p} rank={i} teams={teams} />
        ))}
      </div>

      {/* Pro upsell */}
      <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <p style={{ fontSize: '13px', color: '#7a9a7a' }}>
          🔒 Unlock <span style={{ color: '#00FF87' }}>Transfer Optimizer</span> — see exactly who to buy and sell this gameweek
        </p>
        <button style={{ background: '#00FF87', color: '#0a0e0a', border: 'none', padding: '8px 20px', borderRadius: '8px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', whiteSpace: 'nowrap' }}>
          Upgrade to Pro →
        </button>
      </div>
    </div>
  );
}

function CaptainCard({ player, rank, teams }) {
  const opp = teams.find(t => t.id === player.nextFix?.opponent)?.short_name || '?';
  const venue = player.nextFix?.is_home ? 'H' : 'A';
  const fdr = player.nextFix?.difficulty || 3;
  const isTop = rank === 0;

  const fdrColor = fdr <= 2 ? '#00FF87' : fdr >= 4 ? '#FF4757' : '#FFD700';

  return (
    <div style={{
      background: isTop ? 'rgba(255,215,0,0.06)' : 'rgba(0,0,0,0.2)',
      border: `1px solid ${isTop ? 'rgba(255,215,0,0.3)' : 'rgba(255,255,255,0.05)'}`,
      borderRadius: '12px',
      padding: '20px',
      position: 'relative',
    }}>
      <div style={{ position: 'absolute', top: '14px', right: '14px', fontSize: '10px', fontWeight: 700, letterSpacing: '1px', color: isTop ? '#FFD700' : '#4a6a4a' }}>
        {isTop ? '★ CAPTAIN' : rank === 1 ? '2ND' : '3RD'}
      </div>
      <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '3px' }}>{player.web_name}</div>
      <div style={{ fontSize: '12px', color: '#7a9a7a', marginBottom: '14px' }}>
        {teams.find(t => t.id === player.team)?.short_name} · {POSITION_MAP[player.element_type]}
      </div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <Pill color="#00FF87">Form: {player.form}</Pill>
        <Pill color="#00B4FF">vs {opp} ({venue})</Pill>
        <Pill color={fdrColor}>FDR: {fdr}</Pill>
      </div>
    </div>
  );
}

function Pill({ children, color }) {
  return (
    <span style={{ fontSize: '11px', fontFamily: 'DM Mono, monospace', padding: '3px 10px', borderRadius: '20px', background: `${color}15`, border: `1px solid ${color}30`, color }}>
      {children}
    </span>
  );
}
