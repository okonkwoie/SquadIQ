import { calcCaptainScore, getNextFixture, POSITION_MAP } from '../utils/fpl';

export default function CaptainBox({ players, teams, fixtures }) {
  const starting = players.filter(p => p.position_order <= 11);

  const candidates = [...starting]
    .map(p => {
      const nextFix = getNextFixture(p.team, fixtures);
      return { ...p, nextFix, score: calcCaptainScore(p, nextFix) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <div className="bg-[#141c14] border border-yellow-500/20 rounded-2xl p-7 mb-8"
      style={{ background: 'linear-gradient(135deg, rgba(255,215,0,0.05), rgba(255,215,0,0.01))' }}>
      <h3 className="text-xs font-bold tracking-[3px] text-yellow-400 uppercase mb-5">
        ⚡ Captain Recommendations
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {candidates.map((p, i) => (
          <CaptainCard key={p.id} player={p} rank={i} teams={teams} />
        ))}
      </div>

      {/* FREE TIER NOTE */}
      <div className="mt-5 pt-5 border-t border-[#1f2e1f] flex items-center justify-between flex-wrap gap-3">
        <p className="text-xs text-gray-600">
          ✓ Captain pick is free every gameweek
        </p>
        <div className="bg-yellow-400/10 border border-yellow-400/20 rounded-lg px-4 py-2 text-xs text-yellow-400">
          🔒 Upgrade to Pro — unlock transfer optimizer & full squad analysis
        </div>
      </div>
    </div>
  );
}

function CaptainCard({ player, rank, teams }) {
  const opp = teams.find(t => t.id === player.nextFix?.opponent)?.short_name || '?';
  const venue = player.nextFix?.is_home ? 'H' : 'A';
  const fdr = player.nextFix?.difficulty || 3;
  const isTop = rank === 0;

  return (
    <div className={`relative rounded-xl p-5 border transition-all ${
      isTop
        ? 'border-yellow-400/40 bg-yellow-400/5'
        : 'border-[#1f2e1f] bg-black/20'
    }`}>
      <div className={`absolute top-4 right-4 text-xs font-bold tracking-widest ${
        isTop ? 'text-yellow-400' : 'text-gray-600'
      }`}>
        {isTop ? '★ CAPTAIN' : rank === 1 ? '2ND' : '3RD'}
      </div>

      <div className="font-semibold text-base mb-1">{player.web_name}</div>
      <div className="text-xs text-gray-500 mb-4">
        {teams.find(t => t.id === player.team)?.short_name} · {POSITION_MAP[player.element_type]}
      </div>

      <div className="flex flex-wrap gap-2">
        <Pill color="green">Form: {player.form}</Pill>
        <Pill color="blue">vs {opp} ({venue})</Pill>
        <Pill color={fdr <= 2 ? 'green' : fdr >= 4 ? 'red' : 'yellow'}>FDR: {fdr}</Pill>
      </div>
    </div>
  );
}

function Pill({ children, color }) {
  const colors = {
    green: 'bg-green-400/10 border-green-400/20 text-green-400',
    yellow: 'bg-yellow-400/10 border-yellow-400/20 text-yellow-400',
    blue: 'bg-blue-400/10 border-blue-400/20 text-blue-400',
    red: 'bg-red-400/10 border-red-400/20 text-red-400',
  };
  return (
    <span className={`text-xs font-mono px-2 py-1 rounded-full border ${colors[color]}`}>
      {children}
    </span>
  );
}