import { getUpcomingFixtures } from '../utils/fpl';

const FDR_STYLE = {
  1: 'bg-green-500/20 text-green-400',
  2: 'bg-green-400/15 text-green-500',
  3: 'bg-yellow-400/15 text-yellow-400',
  4: 'bg-orange-400/15 text-orange-400',
  5: 'bg-red-500/20 text-red-400',
};

export default function FixtureView({ players, teams, fixtures }) {
  const starting = players.filter(p => p.position_order <= 11);

  return (
    <div className="bg-[#141c14] border border-[#1f2e1f] rounded-2xl p-7 mb-8">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h3 className="text-xs font-bold tracking-[3px] text-gray-500 uppercase">
          Fixture Difficulty — Next 6 Gameweeks
        </h3>
        <div className="flex gap-2 text-xs">
          <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded">Easy</span>
          <span className="bg-yellow-400/15 text-yellow-400 px-2 py-0.5 rounded">Medium</span>
          <span className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded">Hard</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr>
              <th className="text-left text-xs font-mono text-gray-600 tracking-widest uppercase pb-3 pr-4">
                Player
              </th>
              <th className="text-left text-xs font-mono text-gray-600 tracking-widest uppercase pb-3 pr-4">
                Team
              </th>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <th key={i} className="text-left text-xs font-mono text-gray-600 pb-3 pr-3">
                  GW+{i}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {starting.map(p => {
              const teamName = teams.find(t => t.id === p.team)?.short_name || '?';
              const upcoming = getUpcomingFixtures(p.team, fixtures, 6);
              return (
                <tr key={p.id} className="border-t border-[#1f2e1f]">
                  <td className="py-3 pr-4 font-semibold text-sm">{p.web_name}</td>
                  <td className="py-3 pr-4 text-xs text-gray-500 font-mono">{teamName}</td>
                  {[0, 1, 2, 3, 4, 5].map(i => {
                    if (!upcoming[i]) {
                      return (
                        <td key={i} className="py-3 pr-3">
                          <span className="text-xs text-gray-700">BGW</span>
                        </td>
                      );
                    }
                    const f = upcoming[i];
                    const opp = teams.find(t => t.id === f.opponent)?.short_name || '?';
                    const venue = f.is_home ? '' : '(A)';
                    return (
                      <td key={i} className="py-3 pr-3">
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${FDR_STYLE[f.difficulty]}`}>
                          {opp}{venue}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* PRO UPSELL - locked extra GW */}
      <div className="mt-5 pt-4 border-t border-[#1f2e1f]">
        <p className="text-xs text-gray-600">
          🔒 <span className="text-green-500">Pro</span> — unlock 6-gameweek fixture planning + differential picks
        </p>
      </div>
    </div>
  );
}