export default function Hero({ onAnalyze }) {
  return (
    <section className="relative z-10 text-center px-5 pt-20 pb-14">
      <div className="inline-block font-mono text-xs text-green-400 tracking-widest uppercase mb-5">
        FPL Intelligence Engine
      </div>

      <h1 className="font-display text-7xl md:text-9xl leading-none tracking-wide mb-6">
        Stop <span className="text-green-400">Guessing.</span>
        <br />Start Winning.
      </h1>

      <p className="text-gray-400 text-lg max-w-xl mx-auto mb-12 font-light leading-relaxed">
        Enter your FPL Team ID. Get your captain pick, squad analysis,
        and fixture view — powered by live data. Free every gameweek.
      </p>

      <TeamInput onAnalyze={onAnalyze} />

      <p className="mt-4 text-xs text-gray-600">
        Find your ID at{' '}
        
          href="https://fantasy.premierleague.com"
          target="_blank"
          rel="noreferrer"
          className="text-green-500 hover:underline"
        >
          fantasy.premierleague.com
        </a>
        {' '}then Your Team, check the URL
      </p>
    </section>
  );
}

function TeamInput({ onAnalyze }) {
  function handleSubmit(e) {
    e.preventDefault();
    const id = e.target.teamId.value.trim();
    if (id) onAnalyze(id);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
      <div className="flex gap-3 bg-[#141c14] border border-[#1f2e1f] rounded-xl px-5 py-2 focus-within:border-green-500/50 transition-all">
        <input
          name="teamId"
          type="number"
          placeholder="Enter your FPL Team ID..."
          className="flex-1 bg-transparent outline-none text-white font-mono text-base placeholder:text-gray-600 placeholder:text-sm"
          min="1"
        />
        <button
          type="submit"
          className="bg-green-400 text-black font-bold text-sm px-6 py-3 rounded-lg hover:bg-green-300 active:scale-95 transition-all whitespace-nowrap"
        >
          Analyze Squad
        </button>
      </div>
    </form>
  );
}