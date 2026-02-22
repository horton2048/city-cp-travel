function InputForm({ onSubmit }) {
  try {
    const [name, setName] = React.useState('');
    const [birthday, setBirthday] = React.useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (birthday) {
        onSubmit({ name: name || '旅行者', birthday });
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center px-6 relative z-10"
           data-name="input-form" data-file="components/InputForm.js">
        <div className="glass-card p-8 max-w-sm w-full">
          <h2 className="text-2xl font-bold text-white text-center mb-2">✨ 解锁你的城市CP</h2>
          <p className="text-white/70 text-center text-sm mb-6">填写信息，开启五行能量解析</p>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-white/90 text-sm mb-2">你的称呼（可选）</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="怎么称呼你？"
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 
                         text-white placeholder-white/50 focus:outline-none focus:border-white/60"
              />
            </div>
            
            <div>
              <label className="block text-white/90 text-sm mb-2">公历生日 *</label>
              <input
                type="date"
                value={birthday}
                onChange={(e) => setBirthday(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 
                         text-white focus:outline-none focus:border-white/60"
                style={{ colorScheme: 'dark' }}
              />
            </div>
            
            <button type="submit" className="btn-primary w-full mt-4" disabled={!birthday}>
              解析我的命定城市
            </button>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('InputForm error:', error);
    return null;
  }
}