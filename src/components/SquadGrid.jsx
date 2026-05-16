import { POSITION_MAP } from '../utils/fpl';

const GROUPS = [
  { label: 'Goalkeepers', posId: 1 },
  { label: 'Defenders', posId: 2 },
  { label: 'Midfielders', posId: 3 },
  { label: 'Forwards', posId: 4 },
];

const POS_ACCENT = {
  1: 'bg-yellow-400',
  2: 'bg-blue-400',
  3: 'bg-green-400',
  4: 'bg-red-400',
};

export default function SquadGrid({ players, teams, captainId }) {
  const starting = players.filter(p => p.position_order <= 11);
  const bench = players.filter(p => p.position_order > 11);

  return (
    <div className="mb-8">
      <div className="text-xs font-bold tracking-[3px] text-gray-600 uppercase mb-6">
        Your Squad
      </div>

      {GROUPS.map(group => {
        const groupPlayers = starting.filter(p => p.element_type === group.posId);
        if (!groupPlayers.length) return null;
        return (
          <div key={group.posId} className="mb-6">
            <div className="text-xs font-mono text-gray-600 tracking-widest uppercase mb-3">
              {group.label}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {groupPlayers.map(p => (
                <PlayerCard
                  key={p.id}
                  player={p}
                  teams={teams}
                  isTopCaptain={p.id === captainId}
                />
              ))}
            </div>
          </div>
        );
      })}

      {/* BENCH */}
      <div className="mb-3">
        <div className="text-xs font-mono text-gray-700 tracking-widest uppercase mb-3">
          Bench
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {bench.map(p => (
            <PlayerCard key={p.id} player={p} teams={teams} isBench />
          ))}
        </div>
      </div>

      {/* PRO UPSELL */}
      <div className="mt-6 rounded-xl border border-[#1f2e1f] bg-[#141c14] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold mb-1">🔒 Transfer Optimizer</div>
          <div className="text-xs text-gray-500">
            We identified transfers that could gain you points this gameweek.
          </div>
        </div>
        <button className="bg-green-400 text-black font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-green-300 transition-all">
          Unlock with Pro →
        </button>
      </div>
    </div>
  );
}

function PlayerCard({ player, teams, isTopCaptain, isBench }) {
  const teamName = teams.find(t => t.id === player.team)?.short_name || '?';
  const isInjured = player.chance_of_playing_next_round !== null &&
    player.chance_of_playing_next_round < 100;

  return (
    <div className={`relative bg-[#141c14] border rounded-xl p-4 transition-all hover:-translate-y-0.5 overflow-hidden ${
      isTopCaptain
        ? 'border-yellow-400/40 bg-yellow-400/5'
        : 'border-[#1f2e1f] hover:border-green-400/30'
    } ${isBench ? 'opacity-60' : ''}`}>

      {/* position accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 ${POS_ACCENT[player.element_type]}`} />

      {isTopCaptain && (
        <div className="absolute top-2.5 right-2.5 bg-yellow-400 text-black text-[9px] font-bold px-1.5 py-0.5 rounded">
          ★ CAP
        </div>
      )}

      {isInjured && !isTopCaptain && (
        <div className="absolute top-2.5 right-2.5 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
          {player.chance_of_playing_next_round ?? '?'}%
        </div>
      )}

      <div className="font-semibold text-sm truncate mb-0.5">{player.web_name}</div>
      <div className="text-xs text-gray-500 mb-3">
        {teamName} · {POSITION_MAP[player.element_type]}
      </div>

      <div className="flex items-end justify-between">
        <div className="font-display text-3xl text-green-400 leading-none">
          {player.event_points ?? '—'}
        </div>
        <div className="text-right text-xs text-gray-600 font-mono">
          <div>Form {player.form}</div>
          <div>{parseFloat(player.selected_by_percent).toFixed(1)}% sel</div>
        </div>
      </div>

      <div className="mt-2 text-xs text-gray-600 font-mono">
        £{(player.now_cost / 10).toFixed(1)}m
      </div>
    </div>
  );
}