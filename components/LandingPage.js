function LandingPage({ onStart }) {
  try {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 relative z-10" 
           data-name="landing" data-file="components/LandingPage.js">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🏙️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow mb-4">
            城市 CP
          </h1>
          <p className="text-xl text-white/90 mb-2">你的年度命定之城</p>
          <p className="text-white/70 text-sm">
            根据你的五行能量场，找到2026年最旺你的城市
          </p>
        </div>
        
        <div className="glass-card p-8 max-w-sm w-full text-center">
          <p className="text-white/90 mb-6 leading-relaxed">
            每座城市都有独特的能量场<br/>
            找到与你命格最契合的那一座<br/>
            开启一段命中注定的旅程
          </p>
          <button onClick={onStart} className="btn-primary w-full">
            开启宿命之旅
          </button>
        </div>
        
        <p className="text-white/50 text-xs mt-8">
          ✨ 仅需10秒，发现你的城市CP
        </p>
      </div>
    );
  } catch (error) {
    console.error('LandingPage error:', error);
    return null;
  }
}