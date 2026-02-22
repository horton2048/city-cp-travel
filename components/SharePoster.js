function SharePoster({ result, userName, onClose }) {
  try {
    const posterRef = React.useRef(null);
    const [saving, setSaving] = React.useState(false);
    const elementNames = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };
    const elementColors = { wood: '#22C55E', fire: '#EF4444', earth: '#F59E0B', metal: '#A1A1AA', water: '#3B82F6' };

    const handleSave = async () => {
      setSaving(true);
      try {
        const canvas = await html2canvas(posterRef.current, { 
          scale: 2, useCORS: true, backgroundColor: null, logging: false
        });
        const link = document.createElement('a');
        link.download = `城市CP-${result.cityName}-${userName}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (err) { console.error('Save error:', err); }
      setSaving(false);
    };

    const shareToWeibo = () => {
      const text = `我的2026年命定城市是【${result.cityName}】！${result.quote} 快来测测你的城市CP吧~`;
      window.open(`https://service.weibo.com/share/share.php?title=${encodeURIComponent(text)}`, '_blank');
    };

    // 标签样式 - 使用 table-cell 实现垂直居中
    const tagStyle = {
      display: 'table-cell',
      verticalAlign: 'middle',
      textAlign: 'center',
      height: '28px',
      width: '72px',
      fontSize: '12px',
      color: 'rgba(255,255,255,0.9)',
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: '14px'
    };

    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" 
           data-name="share-poster" data-file="components/SharePoster.js" onClick={onClose}>
        <div className="max-w-sm w-full" onClick={e => e.stopPropagation()}>
          <div ref={posterRef} style={{ width: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)', borderRadius: '24px', overflow: 'hidden' }}>
            <PosterImage result={result} userName={userName} elementNames={elementNames} elementColors={elementColors} />
            <PosterContent result={result} elementNames={elementNames} tagStyle={tagStyle} />
          </div>
          <PosterButtons handleSave={handleSave} shareToWeibo={shareToWeibo} saving={saving} onClose={onClose} />
        </div>
      </div>
    );
  } catch (error) { console.error('SharePoster error:', error); return null; }
}

function PosterImage({ result, userName, elementNames, elementColors }) {
  return (
    <div style={{ position: 'relative', height: '224px', overflow: 'hidden' }}>
      <img src={result.cityImage} alt={result.cityName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} crossOrigin="anonymous" />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.3) 50%, transparent)' }} />
      <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'table' }}>
        <div style={{ display: 'table-cell', verticalAlign: 'middle', textAlign: 'center', height: '28px', padding: '0 14px', fontSize: '12px', color: '#fff', backgroundColor: elementColors[result.neededElement], borderRadius: '14px' }}>
          {elementNames[result.neededElement]}属性城市
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '48px', left: '16px', fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>@{userName} 的2026命定之城</div>
      <div style={{ position: 'absolute', bottom: '12px', left: '16px', fontSize: '32px', fontWeight: 'bold', color: '#fff' }}>{result.cityName}</div>
    </div>
  );
}

function PosterContent({ result, elementNames, tagStyle }) {
  return (
    <div style={{ padding: '20px', background: 'rgba(255,255,255,0.1)' }}>
      <div style={{ color: 'rgba(255,255,255,0.95)', fontSize: '14px', lineHeight: '24px', fontStyle: 'italic' }}>"{result.quote}"</div>
      <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
          <tbody>
            <tr>
              <td style={{ width: '72px', padding: '0' }}>
                <div style={tagStyle}>本命·{elementNames[result.birthElement]}</div>
              </td>
              <td style={{ width: '8px' }}></td>
              <td style={{ width: '72px', padding: '0' }}>
                <div style={tagStyle}>喜用·{elementNames[result.neededElement]}</div>
              </td>
              <td></td>
              <td style={{ textAlign: 'right', fontSize: '12px', color: 'rgba(255,255,255,0.5)', padding: '0' }}>城市CP © 2026</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PosterButtons({ handleSave, shareToWeibo, saving, onClose }) {
  return (
    <div>
      <div className="flex gap-3 mt-4 justify-center">
        <button onClick={handleSave} disabled={saving} className="flex-1 py-3 rounded-xl bg-white text-[var(--primary-color)] font-semibold flex items-center justify-center gap-2">
          <div className="icon-download text-lg"></div>{saving ? '生成中...' : '保存海报'}
        </button>
        <button onClick={shareToWeibo} className="flex-1 py-3 rounded-xl bg-[#E6162D] text-white font-semibold flex items-center justify-center gap-2">
          <div className="icon-share-2 text-lg"></div>分享微博
        </button>
      </div>
      <button onClick={onClose} className="w-full mt-3 py-2 text-white/70 text-sm">关闭</button>
    </div>
  );
}