const BASE = 'https://redesigned-winner-66wqpv7q9q7h4wxr-3001.app.github.dev';

export async function fetchFPL(endpoint) {
  const res = await fetch(BASE + endpoint);
  if (!res.ok) throw new Error('FPL API error');
  return res.json();
}

export function getCurrentEvent(events) {
  const current = events.find(e => e.is_current);
  if (current) return current;
  const next = events.find(e => e.is_next);
  if (next) return next;
  const finished = events.filter(e => e.finished);
  return finished[finished.length - 1];
}

export function getNextFixture(teamId, fixtures) {
  const upcoming = fixtures
    .filter(f => !f.finished && (f.team_h === teamId || f.team_a === teamId))
    .sort((a, b) => a.event - b.event);
  if (!upcoming.length) {
    const past = fixtures
      .filter(f => f.team_h === teamId || f.team_a === teamId)
      .sort((a, b) => b.event - a.event);
    if (!past.length) return null;
    const f = past[0];
    return {
      difficulty: f.team_h === teamId ? f.team_h_difficulty : f.team_a_difficulty,
      is_home: f.team_h === teamId,
      opponent: f.team_h === teamId ? f.team_a : f.team_h,
      event: f.event
    };
  }
  const f = upcoming[0];
  return {
    difficulty: f.team_h === teamId ? f.team_h_difficulty : f.team_a_difficulty,
    is_home: f.team_h === teamId,
    opponent: f.team_h === teamId ? f.team_a : f.team_h,
    event: f.event
  };
}

export function getUpcomingFixtures(teamId, fixtures, n = 6) {
  const upcoming = fixtures
    .filter(f => !f.finished && (f.team_h === teamId || f.team_a === teamId))
    .sort((a, b) => a.event - b.event)
    .slice(0, n);
  if (upcoming.length) {
    return upcoming.map(f => ({
      event: f.event,
      difficulty: f.team_h === teamId ? f.team_h_difficulty : f.team_a_difficulty,
      is_home: f.team_h === teamId,
      opponent: f.team_h === teamId ? f.team_a : f.team_h
    }));
  }
  return fixtures
    .filter(f => f.team_h === teamId || f.team_a === teamId)
    .sort((a, b) => b.event - a.event)
    .slice(0, n)
    .map(f => ({
      event: f.event,
      difficulty: f.team_h === teamId ? f.team_h_difficulty : f.team_a_difficulty,
      is_home: f.team_h === teamId,
      opponent: f.team_h === teamId ? f.team_a : f.team_h
    }));
}

export function calcCaptainScore(player, nextFixture) {
  const form = parseFloat(player.form) || 0;
  const fdr = nextFixture ? (6 - nextFixture.difficulty) : 3;
  const home = nextFixture?.is_home ? 1 : 0;
  const bonus = player.bonus / Math.max(player.minutes / 90, 1) || 0;
  return (form * 0.4) + (fdr * 0.3) + (home * 0.2) + (Math.min(bonus, 5) * 0.1);
}

export const POSITION_MAP = { 1: 'GK', 2: 'DEF', 3: 'MID', 4: 'FWD' };
export const POSITION_CLASS = { 1: 'gk', 2: 'def', 3: 'mid', 4: 'fwd' };
