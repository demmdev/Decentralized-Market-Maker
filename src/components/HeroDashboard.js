'use client';

export default function HeroDashboard() {
  const markets = [
    { q: 'BTC above $150K by Dec 2026?', yes: 67, vol: '$2.4M', hot: true },
    { q: 'SOL flips ETH market cap?', yes: 23, vol: '$890K', hot: false },
    { q: 'Fed cuts rates in Q3?', yes: 54, vol: '$1.8M', hot: true },
    { q: 'Trump wins 2028 primary?', yes: 41, vol: '$3.1M', hot: false },
  ];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 580,
        borderRadius: 16,
        border: '1px solid var(--border-subtle)',
        background: 'var(--bg-card)',
        overflow: 'hidden',
        boxShadow:
          '0 40px 80px rgba(0,0,0,0.5), 0 0 120px rgba(153,69,255,0.08)',
        animation: 'float 6s ease-in-out infinite',
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'rgba(255,255,255,0.02)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--accent-green)',
            }}
          />
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
            }}
          >
            Live Markets
          </span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['Trending', 'New', 'Closing Soon'].map((t) => (
            <span
              key={t}
              style={{
                padding: '4px 10px',
                borderRadius: 6,
                fontSize: 11,
                fontWeight: 500,
                color: t === 'Trending' ? 'var(--accent-green)' : 'var(--text-tertiary)',
                background: t === 'Trending' ? 'rgba(20,241,149,0.08)' : 'transparent',
                border: `1px solid ${t === 'Trending' ? 'rgba(20,241,149,0.15)' : 'var(--border-subtle)'}`,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Markets */}
      {markets.map((m, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 20px',
            borderBottom: i < markets.length - 1 ? '1px solid var(--border-subtle)' : 'none',
            transition: 'background 0.2s',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: 'var(--text-primary)',
                marginBottom: 4,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {m.q}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
              Vol: {m.vol}{' '}
              {m.hot && (
                <span style={{ color: 'var(--accent-purple)', marginLeft: 6 }}>
                  🔥 Trending
                </span>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, marginLeft: 12, flexShrink: 0 }}>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--accent-green)',
                background: 'rgba(20,241,149,0.08)',
                border: '1px solid rgba(20,241,149,0.15)',
              }}
            >
              Yes {m.yes}¢
            </span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                color: '#FF6B6B',
                background: 'rgba(255,107,107,0.08)',
                border: '1px solid rgba(255,107,107,0.15)',
              }}
            >
              No {100 - m.yes}¢
            </span>
          </div>
        </div>
      ))}

      {/* Bottom stats */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          padding: '12px 20px',
          background: 'rgba(255,255,255,0.015)',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        {[
          ['Total Volume', '$42.8M'],
          ['Active Markets', '1,247'],
          ['Traders', '18.4K'],
        ].map(([l, v]) => (
          <div key={l} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{v}</div>
            <div style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
