import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { fetchFPL, calcCaptainScore, getNextFixture, POSITION_MAP } from '../utils/fpl';

function getNextDeadlineEvent(events) {
  const now = new Date();
  const upcoming = events
    .filter(e => new Date(e.deadline_time) > now)
    .sort((a, b) => new Date(a.deadline_time) - new Date(b.deadline_time));
  if (upcoming.length) return upcoming[0];
  const finished = events.filter(e => e.finished);
  return finished[finished.length - 1];
}

function getMostRecentEvent(events) {
  const current = events.find(e => e.is_current);
  if (current) return current;
  return events.filter(e => e.finished).sort((a, b) => b.id - a.id)[0];
}

function detectFormation(starting) {
  const defs = starting.filter(p => p.element_type === 2).length;
  const mids = starting.filter(p => p.element_type === 3).length;
  const fwds = starting.filter(p => p.element_type === 4).length;
  return `${defs}-${mids}-${fwds}`;
}

const POS_BG = { 1: '#f59e0b', 2: '#3b82f6', 3: '#10b981', 4: '#ef4444' };
const FDR_COLOR = { 1: '#00a651', 2: '#4caf50', 3: '#cc6600', 4: '#cc3300', 5: '#cc0000' };

export default function Results() {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const [state, setState] = useState('loading');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { if (teamId) analyze(teamId); }, [teamId]);

  async function analyze(id) {
    setState('loading');
    try {
      const [bootstrap, fixtures] = await Promise.all([
        fetchFPL('/bootstrap-static/'),
        fetchFPL('/fixtures/'),
      ]);
      const nextEvent = getNextDeadlineEvent(bootstrap.events);
      const currentEvent = getMostRecentEvent(bootstrap.events);
      const [picks, team] = await Promise.all([
        fetchFPL(`/entry/${id}/event/${currentEvent.id}/picks/`),
        fetchFPL(`/entry/${id}/`),
      ]);
      const players = picks.picks.map(pick => {
        const p = bootstrap.elements.find(el => el.id === pick.element);
        const nextFix = getNextFixture(p.team, fixtures);
        return { ...p, position_order: pick.position, isCaptain: pick.is_captain, isVC: pick.is_vice_captain, multiplier: pick.multiplier, nextFix, captainScore: calcCaptainScore(p, nextFix) };
      });
      const topCaptain = [...players].filter(p => p.position_order <= 11).sort((a, b) => b.captainScore - a.captainScore)[0];
      setData({ team, picks, players, bootstrap, fixtures, captainId: topCaptain?.id, nextEvent, currentEvent });
      setState('success');
    } catch (e) {
      setError('Could not load squad. Please check your Team ID and try again.');
      setState('error');
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8f7f4', color: '#1a1a1a', fontFamily: 'Georgia, serif' }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      <header style={{ background: '#1a1a1a', padding: '0 48px', borderBottom: '3px solid #00FF87' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px' }}>
          <div onClick={() => navigate('/')} style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '24px', letterSpacing: '4px', color: '#00FF87', cursor: 'pointer' }}>
            Squad<span style={{ color: '#fff' }}>IQ</span>
          </div>
          <button onClick={() => navigate('/')} style={{ background: 'transparent', color: '#999', border: '1px solid #444', padding: '6px 16px', borderRadius: '4px', fontSize: '12px', cursor: 'pointer', fontFamily: 'sans-serif' }}>
            ← New Search
          </button>
        </div>
      </header>

      {state === 'loading' && (
        <div style={{ textAlign: 'center', padding: '120px 20px' }}>
          <div style={{ width: '40px', height: '40px', border: '3px solid #ddd', borderTopColor: '#00FF87', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 20px' }} />
          <p style={{ color: '#999', fontFamily: 'sans-serif', fontSize: '12px', letterSpacing: '2px' }}>LOADING SQUAD...</p>
        </div>
      )}

      {state === 'error' && (
        <div style={{ maxWidth: '560px', margin: '60px auto', padding: '0 20px' }}>
          <div style={{ background: '#fff0f0', border: '1px solid #ffcccc', borderRadius: '4px', padding: '20px', color: '#cc0000', textAlign: 'center', fontFamily: 'sans-serif' }}>{error}</div>
        </div>
      )}

      {state === 'success' && data && <SquadView data={data} navigate={navigate} />}
    </div>
  );
}

function SquadView({ data, navigate }) {
  const { team, picks, players, bootstrap, fixtures, captainId, nextEvent, currentEvent } = data;
  const history = picks?.entry_history;
  const deadline = nextEvent ? new Date(nextEvent.deadline_time) : null;
  const deadlineStr = deadline ? deadline.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : null;
  const starting = players.filter(p => p.position_order <= 11);
  const bench = players.filter(p => p.position_order > 11).sort((a, b) => a.position_order - b.position_order);
  const gk = starting.filter(p => p.element_type === 1);
  const defs = starting.filter(p => p.element_type === 2);
  const mids = starting.filter(p => p.element_type === 3);
  const fwds = starting.filter(p => p.element_type === 4);
  const formation = detectFormation(starting);
  const candidates = [...starting].map(p => ({ ...p, score: calcCaptainScore(p, p.nextFix) })).sort((a, b) => b.score - a.score).slice(0, 3);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 48px 80px' }}>

      {/* MANAGER HEADER */}
      <div style={{ marginBottom: '32px', paddingBottom: '24px', borderBottom: '2px solid #1a1a1a' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 700, letterSpacing: '2px', color: '#fff', background: '#1a1a1a', display: 'inline-block', padding: '3px 10px', marginBottom: '12px' }}>
              {currentEvent?.name?.toUpperCase()} SQUAD
            </div>
            <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '52px', letterSpacing: '2px', lineHeight: 1, marginBottom: '8px' }}>{team.name}</h1>
            <p style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#666' }}>
              {team.player_first_name} {team.player_last_name}
              {nextEvent && deadlineStr && <span style={{ marginLeft: '12px', color: '#cc0000', fontWeight: 600 }}>Next deadline: {deadlineStr}</span>}
            </p>
          </div>
          <div style={{ display: 'flex', border: '1px solid #e0e0e0', borderRadius: '4px', overflow: 'hidden', background: '#fff' }}>
            {[
              { val: history?.points ?? '—', label: 'GW Pts' },
              { val: (history?.total_points ?? '—').toLocaleString(), label: 'Total' },
              { val: history?.overall_rank ? `#${history.overall_rank.toLocaleString()}` : '—', label: 'Rank' },
              { val: `£${((team.last_deadline_value || 1000) / 10).toFixed(1)}m`, label: 'Value' },
            ].map((s, i) => (
              <div key={s.label} style={{ padding: '16px 24px', textAlign: 'center', borderRight: i < 3 ? '1px solid #e0e0e0' : 'none' }}>
                <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px', lineHeight: 1, marginBottom: '4px' }}>{s.val}</div>
                <div style={{ fontFamily: 'sans-serif', fontSize: '10px', color: '#999', textTransform: 'uppercase', letterSpacing: '1px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px', alignItems: 'start' }}>

        {/* LEFT: PITCH */}
        <div>
          {/* Pitch */}
          <div style={{ position: 'relative', background: '#2d5a1b', borderRadius: '8px', overflow: 'hidden', marginBottom: '12px' }}>
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} viewBox="0 0 600 560" preserveAspectRatio="none">
              {[0,1,2,3,4,5,6,7,8,9].map(i => <rect key={i} x={i*60} y="0" width="60" height="560" fill={i%2===0 ? 'rgba(0,0,0,0.06)' : 'transparent'}/>)}
              <rect x="20" y="12" width="560" height="536" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2"/>
              <line x1="20" y1="280" x2="580" y2="280" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
              <circle cx="300" cy="280" r="55" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
              <circle cx="300" cy="280" r="3" fill="rgba(255,255,255,0.4)"/>
              <rect x="170" y="12" width="260" height="80" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
              <rect x="230" y="12" width="140" height="40" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
              <rect x="170" y="468" width="260" height="80" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
              <rect x="230" y="508" width="140" height="40" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
              <circle cx="300" cy="70" r="3" fill="rgba(255,255,255,0.4)"/>
              <circle cx="300" cy="490" r="3" fill="rgba(255,255,255,0.4)"/>
            </svg>
            <div style={{ position: 'absolute', top: '10px', left: '14px', fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '2px' }}>{formation}</div>
            <div style={{ position: 'relative', zIndex: 2, padding: '32px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', minHeight: '560px', gap: '8px' }}>
              <PlayerRow players={fwds} teams={bootstrap.teams} captainId={captainId} />
              <PlayerRow players={mids} teams={bootstrap.teams} captainId={captainId} />
              <PlayerRow players={defs} teams={bootstrap.teams} captainId={captainId} />
              <PlayerRow players={gk} teams={bootstrap.teams} captainId={captainId} />
            </div>
          </div>

          {/* Bench */}
          <div style={{ background: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px', padding: '16px 20px' }}>
            <div style={{ fontFamily: 'sans-serif', fontSize: '10px', fontWeight: 700, letterSpacing: '2px', color: '#999', textTransform: 'uppercase', marginBottom: '12px' }}>Bench</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {bench.map(p => {
                const teamName = bootstrap.teams.find(t => t.id === p.team)?.short_name || '?';
                return (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', background: '#f8f7f4', borderRadius: '4px' }}>
                    <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: POS_BG[p.element_type], display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: '11px', color: '#fff' }}>{p.event_points ?? 0}</span>
                    </div>
                    <div>
                      <div style={{ fontFamily: 'sans-serif', fontWeight: 600, fontSize: '12px' }}>{p.web_name}</div>
                      <div style={{ fontFamily: 'sans-serif', fontSize: '10px', color: '#999' }}>{teamName} · {POSITION_MAP[p.element_type]}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div>
          {/* Captain Panel */}
          <div style={{ background: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden', marginBottom: '16px' }}>
            <div style={{ background: '#1a1a1a', padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 700, letterSpacing: '2px', color: '#00FF87' }}>CAPTAIN PICK</div>
              {nextEvent && <div style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#666' }}>{nextEvent.name}</div>}
            </div>
            {deadlineStr && (
              <div style={{ background: '#fff8f0', borderBottom: '1px solid #ffe0c0', padding: '8px 20px', fontFamily: 'sans-serif', fontSize: '11px', color: '#cc6600' }}>
                ⏰ Deadline: {deadlineStr}
              </div>
            )}
            <div style={{ padding: '16px' }}>
              {candidates.map((p, i) => {
                const opp = bootstrap.teams.find(t => t.id === p.nextFix?.opponent)?.short_name || '?';
                const venue = p.nextFix?.is_home ? 'H' : 'A';
                const fdr = p.nextFix?.difficulty || 3;
                const fdrColor = fdr <= 2 ? '#00a651' : fdr >= 4 ? '#cc0000' : '#cc6600';
                const isTop = i === 0;
                return (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', marginBottom: i < 2 ? '8px' : '0', background: isTop ? '#f0fdf4' : '#fafafa', border: `1px solid ${isTop ? '#86efac' : '#e0e0e0'}`, borderRadius: '4px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: isTop ? '#00FF87' : '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: '11px', color: isTop ? '#000' : '#666' }}>{i + 1}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                        <span style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: '14px' }}>{p.web_name}</span>
                        {isTop && <span style={{ fontFamily: 'sans-serif', fontSize: '9px', fontWeight: 700, background: '#00FF87', color: '#000', padding: '1px 6px', borderRadius: '2px', letterSpacing: '1px' }}>CAPTAIN</span>}
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <span style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#666' }}>{bootstrap.teams.find(t => t.id === p.team)?.short_name} · {POSITION_MAP[p.element_type]}</span>
                        <span style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#00a651', fontWeight: 600 }}>Form {p.form}</span>
                        <span style={{ fontFamily: 'sans-serif', fontSize: '11px', color: fdrColor, fontWeight: 600 }}>vs {opp}({venue})</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ borderTop: '1px solid #e0e0e0', padding: '12px 16px', background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'sans-serif', fontSize: '12px', color: '#666' }}>🔒 Transfer Optimizer</span>
              <button style={{ background: '#1a1a1a', color: '#00FF87', border: 'none', padding: '7px 14px', borderRadius: '4px', fontFamily: 'sans-serif', fontWeight: 700, fontSize: '11px', cursor: 'pointer', letterSpacing: '0.5px' }}>Get Pro →</button>
            </div>
          </div>

          {/* Fixture Panel */}
          <div style={{ background: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden' }}>
            <div style={{ background: '#1a1a1a', padding: '14px 20px' }}>
              <div style={{ fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 700, letterSpacing: '2px', color: '#00FF87' }}>FIXTURE DIFFICULTY</div>
            </div>
            <div>
              {starting.map((p, idx) => {
                const teamName = bootstrap.teams.find(t => t.id === p.team)?.short_name || '?';
                const upcoming = fixtures
                  .filter(f => !f.finished && (f.team_h === p.team || f.team_a === p.team))
                  .sort((a, b) => a.event - b.event)
                  .slice(0, 5)
                  .map(f => ({ difficulty: f.team_h === p.team ? f.team_h_difficulty : f.team_a_difficulty, is_home: f.team_h === p.team, opponent: f.team_h === p.team ? f.team_a : f.team_h }));
                return (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 14px', borderBottom: '1px solid #f0f0f0', background: idx % 2 === 0 ? '#fff' : '#fafafa' }}>
                    <div style={{ width: '72px', flexShrink: 0 }}>
                      <div style={{ fontFamily: 'sans-serif', fontWeight: 600, fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.web_name}</div>
                      <div style={{ fontFamily: 'sans-serif', fontSize: '9px', color: '#999' }}>{teamName}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '2px', flex: 1 }}>
                      {[0,1,2,3,4].map(i => {
                        const f = upcoming[i];
                        if (!f) return <div key={i} style={{ flex: 1, height: '22px', background: '#f0f0f0', borderRadius: '2px' }} />;
                        const opp = bootstrap.teams.find(t => t.id === f.opponent)?.short_name || '?';
                        const color = FDR_COLOR[f.difficulty] || '#cc6600';
                        return (
                          <div key={i} style={{ flex: 1, height: '22px', background: `${color}20`, border: `1px solid ${color}40`, borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontFamily: 'sans-serif', fontSize: '8px', fontWeight: 700, color }}>{opp}{f.is_home ? '' : '(A)'}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ padding: '10px 14px', borderTop: '1px solid #e0e0e0', display: 'flex', gap: '12px' }}>
              {[['#00a651','Easy'],['#cc6600','Medium'],['#cc0000','Hard']].map(([c,l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '8px', height: '8px', background: c, borderRadius: '2px' }} />
                  <span style={{ fontFamily: 'sans-serif', fontSize: '10px', color: '#666' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlayerRow({ players, teams, captainId }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
      {players.map(p => <PitchToken key={p.id} player={p} teams={teams} isCaptain={p.id === captainId} />)}
    </div>
  );
}

function PitchToken({ player, teams, isCaptain }) {
  const teamName = teams.find(t => t.id === player.team)?.short_name || '?';
  const isInjured = player.chance_of_playing_next_round !== null && player.chance_of_playing_next_round < 100;
  const bg = POS_BG[player.element_type];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', minWidth: '68px' }}>
      <div style={{ position: 'relative', width: '48px', height: '48px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: bg, border: '3px solid rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
          <span style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: '14px', color: '#fff' }}>{player.event_points ?? 0}</span>
        </div>
        {isCaptain && <div style={{ position: 'absolute', top: '-4px', right: '-4px', width: '18px', height: '18px', background: '#FFD700', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700, color: '#000', border: '2px solid #fff' }}>C</div>}
        {isInjured && !isCaptain && <div style={{ position: 'absolute', top: '-4px', right: '-4px', width: '18px', height: '18px', background: '#ef4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700, color: '#fff', border: '2px solid #fff' }}>!</div>}
      </div>
      <div style={{ background: 'rgba(0,0,0,0.72)', borderRadius: '3px', padding: '2px 7px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: '10px', color: '#fff', whiteSpace: 'nowrap' }}>{player.web_name}</div>
        <div style={{ fontFamily: 'sans-serif', fontSize: '9px', color: 'rgba(255,255,255,0.55)' }}>{teamName}</div>
      </div>
    </div>
  );
}
