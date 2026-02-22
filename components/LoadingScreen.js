function LoadingScreen() {
  try {
    const messages = [
      "正在解析你的星盘配置…",
      "读取五行能量场中…",
      "匹配最契合的城市磁场…",
      "计算2026年最旺运势…",
      "命定之城即将揭晓…"
    ];
    
    const [msgIndex, setMsgIndex] = React.useState(0);
    
    React.useEffect(() => {
      const interval = setInterval(() => {
        setMsgIndex(i => (i + 1) % messages.length);
      }, 600);
      return () => clearInterval(interval);
    }, []);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 relative z-10"
           data-name="loading" data-file="components/LoadingScreen.js">
        <div className="glass-card p-10 text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-white/20"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-white animate-spin"></div>
            <div className="absolute inset-2 rounded-full border-4 border-white/10"></div>
            <div className="absolute inset-2 rounded-full border-4 border-b-white/60 animate-spin"
                 style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
          
          <p className="text-white text-lg font-medium h-7 transition-opacity duration-300">
            {messages[msgIndex]}
          </p>
          
          <div className="flex justify-center gap-1 mt-4">
            {[0, 1, 2].map(i => (
              <div key={i} className="w-2 h-2 rounded-full bg-white/60 animate-bounce"
                   style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoadingScreen error:', error);
    return null;
  }
}