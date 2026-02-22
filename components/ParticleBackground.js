function ParticleBackground() {
  try {
    const particles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      size: 2 + Math.random() * 4
    }));

    return (
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" data-name="particle-bg" data-file="components/ParticleBackground.js">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute rounded-full bg-white/30"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `float ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
              bottom: '-10px'
            }}
          />
        ))}
        <style>{`
          @keyframes float {
            0% { transform: translateY(0) scale(1); opacity: 0; }
            10% { opacity: 0.8; }
            90% { opacity: 0.8; }
            100% { transform: translateY(-100vh) scale(0.5); opacity: 0; }
          }
        `}</style>
      </div>
    );
  } catch (error) {
    console.error('ParticleBackground error:', error);
    return null;
  }
}