export default function ManagerCard({ teamData, picksData, nextEvent }) {
  const history = picksData?.entry_history;

  return (
    <div style={{ background: '#141c14', border: '1px solid #1f2e1f', borderRadius: '16px', padding: '28px 32px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
      <div>
        <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '32px', letterSpacing: '2px', marginBottom: '4px' }}>
          {teamData.name}
        </h2>
        <p style={{ color: '#7a9a7a', fontSize: '13px' }}>
          {teamData.player_first_name} {teamData.player_last_name}
          {history?.event && <span> · GW{history.event} squad</span>}
          {nextEvent && <span style={{ color: '#00FF87' }}> · Showing picks for {nextEvent.name}</span>}
        </p>
      </div>

      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
        <Stat label="GW Points" value={history?.points ?? '—'} />
        <Stat label="Total Pts" value={(history?.total_points ?? teamData.summary_overall_points ?? '—').toLocaleString()} />
        <Stat label="Overall Rank" value={(history?.overall_rank ?? teamData.summary_overall_rank ?? '—').toLocaleString()} />
        <Stat label="Squad Value" value={`£${((teamData.last_deadline_value || 1000) / 10).toFixed(1)}m`} />
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '36px', color: '#00FF87', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '11px', color: '#7a9a7a', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>{label}</div>
    </div>
  );
}
