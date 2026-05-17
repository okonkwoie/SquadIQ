import { useState, useEffect } from 'react';
import { fetchFPL, calcCaptainScore, getNextFixture } from '../utils/fpl';
import ManagerCard from './ManagerCard';
import CaptainBox from './CaptainBox';
import SquadGrid from './SquadGrid';
import FixtureView from './FixtureView';

function getNextDeadlineEvent(events) {
  const now = new Date();
  // Find the next event whose deadline hasn't passed yet
  const upcoming = events
    .filter(e => new Date(e.deadline_time) > now)
    .sort((a, b) => new Date(a.deadline_time) - new Date(b.deadline_time));
  if (upcoming.length) return upcoming[0];
  // Fallback: last finished event
  const finished = events.filter(e => e.finished);
  return finished[finished.length - 1];
}

export default function TeamAnalyzer({ teamId }) {
  const [state, setState] = useState('loading');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (teamId) analyze(teamId);
  }, [teamId]);

  async function analyze(id) {
    setState('loading');
    setError('');
    try {
      const [bootstrap, fixtures] = await Promise.all([
        fetchFPL('/bootstrap-static/'),
        fetchFPL('/fixtures/'),
      ]);

      const nextEvent = getNextDeadlineEvent(bootstrap.events);

      // Get picks from last finished event for squad display
      const lastFinished = bootstrap.events
        .filter(e => e.finished)
        .sort((a, b) => b.id - a.id)[0];

      const picks = await fetchFPL(`/entry/${id}/event/${lastFinished.id}/picks/`);
      const team = await fetchFPL(`/entry/${id}/`);

      const players = picks.picks.map(pick => {
        const p = bootstrap.elements.find(el => el.id === pick.element);
        // Get fixture for the NEXT gameweek deadline
        const nextFix = getNextFixture(p.team, fixtures);
        return {
          ...p,
          position_order: pick.position,
          isCaptain: pick.is_captain,
          isVC: pick.is_vice_captain,
          nextFix,
          captainScore: calcCaptainScore(p, nextFix),
        };
      });

      const topCaptain = [...players]
        .filter(p => p.position_order <= 11)
        .sort((a, b) => b.captainScore - a.captainScore)[0];

      setData({
        team,
        picks,
        players,
        bootstrap,
        fixtures,
        captainId: topCaptain?.id,
        nextEvent,
      });
      setState('success');
    } catch (e) {
      setError('Could not load squad. Please check your Team ID and try again.');
      setState('error');
    }
  }

  if (state === 'loading') {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px', position: 'relative', zIndex: 10 }}>
        <div style={{ width: '44px', height: '44px', border: '2px solid #1f2e1f', borderTopColor: '#00FF87', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
        <p style={{ color: '#7a9a7a', fontFamily: 'DM Mono, monospace', fontSize: '13px' }}>Fetching your squad...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div style={{ maxWidth: '560px', margin: '24px auto', padding: '0 20px', position: 'relative', zIndex: 10 }}>
        <div style={{ background: 'rgba(255,71,87,0.08)', border: '1px solid rgba(255,71,87,0.3)', borderRadius: '12px', padding: '16px', color: '#FF4757', fontSize: '14px', textAlign: 'center' }}>
          {error}
        </div>
      </div>
    );
  }

  const { team, picks, players, bootstrap, fixtures, captainId, nextEvent } = data;

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 48px 60px', position: 'relative', zIndex: 10 }}>
      <ManagerCard teamData={team} picksData={picks} nextEvent={nextEvent} />
      <CaptainBox players={players} teams={bootstrap.teams} fixtures={fixtures} nextEvent={nextEvent} />
      <SquadGrid players={players} teams={bootstrap.teams} captainId={captainId} />
      <FixtureView players={players} teams={bootstrap.teams} fixtures={fixtures} />
    </div>
  );
}
