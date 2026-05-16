import { useState } from 'react';
import { fetchFPL, getCurrentEvent, calcCaptainScore, getNextFixture } from '../utils/fpl';
import ManagerCard from './ManagerCard';
import CaptainBox from './CaptainBox';
import SquadGrid from './SquadGrid';
import FixtureView from './FixtureView';

export default function TeamAnalyzer({ teamId }) {
  const [state, setState] = useState('idle'); // idle | loading | success | error
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  async function analyze(id) {
    setState('loading');
    setError('');
    try {
      const [bootstrap, fixtures] = await Promise.all([
        fetchFPL('/bootstrap-static/'),
        fetchFPL('/fixtures/'),
      ]);

      const currentEvent = getCurrentEvent(bootstrap.events);
      const picks = await fetchFPL(`/entry/${id}/event/${currentEvent.id}/picks/`);
      const team = await fetchFPL(`/entry/${id}/`);

      const players = picks.picks.map(pick => {
        const p = bootstrap.elements.find(el => el.id === pick.element);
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
      });
      setState('success');
    } catch (e) {
      setError('Could not load squad. Please check your Team ID and try again.');
      setState('error');
    }
  }

  // expose analyze so App can call it
  TeamAnalyzer.analyze = analyze;

  if (state === 'idle') return null;

  if (state === 'loading') {
    return (
      <div className="text-center py-20 relative z-10">
        <div className="w-12 h-12 border-2 border-[#1f2e1f] border-t-green-400 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500 font-mono text-sm">Fetching your squad...</p>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="max-w-xl mx-auto mt-6 px-5 relative z-10">
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm text-center">
          {error}
        </div>
      </div>
    );
  }

  const { team, picks, players, bootstrap, fixtures, captainId } = data;

  return (
    <div className="max-w-6xl mx-auto px-5 mt-12 relative z-10">
      <ManagerCard teamData={team} picksData={picks} />
      <CaptainBox
        players={players}
        teams={bootstrap.teams}
        fixtures={fixtures}
      />
      <SquadGrid
        players={players}
        teams={bootstrap.teams}
        captainId={captainId}
      />
      <FixtureView
        players={players}
        teams={bootstrap.teams}
        fixtures={fixtures}
      />
    </div>
  );
}