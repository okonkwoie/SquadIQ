export default function ManagerCard({ teamData, picksData }) {
  const history = picksData?.entry_history;

  return (
    <div className="bg-[#141c14] border border-[#1f2e1f] rounded-2xl p-7 mb-8 flex flex-wrap items-center justify-between gap-5">
      <div>
        <h2 className="font-display text-3xl tracking-widest mb-1">
          {teamData.name}
        </h2>
        <p className="text-gray-500 text-sm">
          {teamData.player_first_name} {teamData.player_last_name} · GW{history?.event || '?'}
        </p>
      </div>

      <div className="flex gap-8 flex-wrap">
        <Stat label="GW Points" value={history?.points ?? '—'} />
        <Stat
          label="Total Pts"
          value={(history?.total_points ?? teamData.summary_overall_points ?? '—').toLocaleString()}
        />
        <Stat
          label="Overall Rank"
          value={(history?.overall_rank ?? teamData.summary_overall_rank ?? '—').toLocaleString()}
        />
        <Stat
          label="Squad Value"
          value={`£${((teamData.last_deadline_value || 1000) / 10).toFixed(1)}m`}
        />
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl text-green-400 leading-none">{value}</div>
      <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{label}</div>
    </div>
  );
}