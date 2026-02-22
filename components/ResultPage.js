function ResultPage({ result, userName, onRestart }) {
  try {
    const [showPoster, setShowPoster] = React.useState(false);
    const elementNames = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };
    const elementEmojis = { wood: '🌿', fire: '🔥', earth: '🏔️', metal: '⚔️', water: '💧' };

    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10"
           data-name="result" data-file="components/ResultPage.js">
        <div className="glass-card overflow-hidden max-w-sm w-full">
          <div className="relative h-52 overflow-hidden">
            <img src={result.cityImage} alt={result.cityName} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute top-4 right-4 text-3xl">{elementEmojis[result.neededElement]}</div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white/80 text-sm">{userName}，你的2026年命定城市是</p>
              <h2 className="text-4xl font-bold text-white text-shadow mt-1">{result.cityName}</h2>
            </div>
          </div>
          
          <div className="p-5">
            <div className="flex gap-2 mb-4">
              <span className="px-3 py-1.5 bg-white/20 rounded-full text-white/90 text-xs flex items-center gap-1">
                <span>本命</span><span className="font-semibold">{elementNames[result.birthElement]}</span>
              </span>
              <span className="px-3 py-1.5 bg-[var(--primary-color)]/40 rounded-full text-white text-xs flex items-center gap-1">
                <span>喜用</span><span className="font-semibold">{elementNames[result.neededElement]}</span>
              </span>
            </div>
            <p className="text-white/90 leading-relaxed text-sm">{result.quote}</p>
          </div>
        </div>

        <div className="flex gap-3 mt-6 w-full max-w-sm">
          <button onClick={() => setShowPoster(true)}
                  className="flex-1 btn-primary flex items-center justify-center gap-2">
            <div className="icon-image text-lg"></div>生成海报
          </button>
          <button onClick={onRestart}
                  className="px-5 py-4 rounded-2xl bg-white/20 text-white font-semibold hover:bg-white/30 transition-all">
            <div className="icon-refresh-cw text-lg"></div>
          </button>
        </div>
        
        <p className="text-white/50 text-xs mt-6 text-center">分享给朋友，一起找到命定城市 ✨</p>

        {showPoster && <SharePoster result={result} userName={userName} onClose={() => setShowPoster(false)} />}
      </div>
    );
  } catch (error) { console.error('ResultPage error:', error); return null; }
}