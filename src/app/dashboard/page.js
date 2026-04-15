'use client';

import { useState, useEffect, useCallback } from 'react';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';
import { GradientText } from '@/components/ui';

/* ── Data ── */
const MARKETS = [
  { id: 1, title: 'BTC above $150K by Dec 2026?', category: 'Crypto', yes: 67, vol: '$2.4M', change: '+2.3%', up: true, hot: true, liquidity: '$890K' },
  { id: 2, title: 'SOL flips ETH market cap?', category: 'Crypto', yes: 23, vol: '$890K', change: '-1.1%', up: false, hot: false, liquidity: '$340K' },
  { id: 3, title: 'Fed cuts rates in Q3 2026?', category: 'Macro', yes: 54, vol: '$1.8M', change: '+4.8%', up: true, hot: true, liquidity: '$620K' },
  { id: 4, title: 'ETF Approval for SOL in 2026?', category: 'Crypto', yes: 72, vol: '$3.1M', change: '+0.5%', up: true, hot: true, liquidity: '$1.1M' },
  { id: 5, title: 'US stablecoin bill passes Senate?', category: 'Politics', yes: 38, vol: '$740K', change: '-2.2%', up: false, hot: false, liquidity: '$280K' },
  { id: 6, title: 'Mars Mission crewed by 2030?', category: 'Tech', yes: 15, vol: '$310K', change: '+0.9%', up: true, hot: false, liquidity: '$120K' },
  { id: 7, title: 'Trump wins 2028 Republican primary?', category: 'Politics', yes: 41, vol: '$5.2M', change: '-0.8%', up: false, hot: true, liquidity: '$2.1M' },
  { id: 8, title: 'Crewed Mars mission launches by 2028?', category: 'Science', yes: 18, vol: '$620K', change: '+1.4%', up: true, hot: false, liquidity: '$210K' },
];

const POSITIONS = [
  { market: 'BTC above $150K by Dec 2026?', side: 'YES', shares: 240, entry: 61, current: 67, pnl: '+$14.40', pnlUp: true },
  { market: 'Fed cuts rates in Q3 2026?', side: 'YES', shares: 100, entry: 48, current: 54, pnl: '+$6.00', pnlUp: true },
  { market: 'US stablecoin bill passes Senate?', side: 'NO', shares: 80, entry: 65, current: 62, pnl: '+$2.40', pnlUp: true },
];

const CATEGORIES = ['All', 'Crypto', 'Politics', 'Macro', 'Tech', 'Science', 'Sports', 'Culture'];

/* ── Wallet Modal ── */
function WalletModal({ onClose, onSelect }) {
  const { wallets } = useWallet();
  const detected = wallets.filter(w => w.readyState === 'Installed' || w.readyState === 'Loadable');
  const others = wallets.filter(w => w.readyState !== 'Installed' && w.readyState !== 'Loadable');

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 999,
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: 380, borderRadius: 16,
          background: 'var(--bg-card)',
          border: '1px solid var(--border-accent)',
          padding: '28px 24px',
          boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>
            Connect Wallet
          </h2>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-tertiary)', fontSize: 22, lineHeight: 1,
          }}>×</button>
        </div>

        {detected.length > 0 && (
          <>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10 }}>
              Detected
            </div>
            {detected.map(w => (
              <WalletRow key={w.adapter.name} wallet={w} onSelect={onSelect} />
            ))}
            <div style={{ borderTop: '1px solid var(--border-subtle)', margin: '16px 0' }} />
          </>
        )}

        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10 }}>
          {detected.length > 0 ? 'More Options' : 'Available Wallets'}
        </div>
        {others.map(w => (
          <WalletRow key={w.adapter.name} wallet={w} onSelect={onSelect} isExternal />
        ))}

        <p style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 20, lineHeight: 1.6 }}>
          By connecting, you agree to our Terms of Service. New to Solana wallets?{' '}
          <a href="https://phantom.app" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-purple)' }}>
            Get Phantom
          </a>
        </p>
      </div>
    </div>
  );
}

function WalletRow({ wallet, onSelect, isExternal }) {
  return (
    <button
      onClick={() => onSelect(wallet.adapter.name)}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 14,
        padding: '12px 14px', borderRadius: 10, marginBottom: 8,
        border: '1px solid var(--border-subtle)',
        background: 'rgba(255,255,255,0.03)', cursor: 'pointer',
        transition: 'all 0.2s', textAlign: 'left',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(153,69,255,0.3)';
        e.currentTarget.style.background = 'rgba(153,69,255,0.06)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border-subtle)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
      }}
    >
      {wallet.adapter.icon && (
        <img src={wallet.adapter.icon} alt={wallet.adapter.name} style={{ width: 32, height: 32, borderRadius: 8 }} />
      )}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{wallet.adapter.name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
          {isExternal ? 'Not installed — click to install' : 'Detected'}
        </div>
      </div>
      {!isExternal && (
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-green)' }} />
      )}
    </button>
  );
}

/* ── Trade Confirm Modal ── */
function TradeModal({ market, side, amount, shares, payout, onConfirm, onClose, loading }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 999,
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: 400, borderRadius: 16,
          background: 'var(--bg-card)',
          border: '1px solid var(--border-accent)',
          padding: '28px 24px',
          boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
        }}
      >
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>
          Confirm Order
        </h2>
        <p style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 24 }}>{market.title}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
          {[
            ['Direction', side, side === 'YES' ? 'var(--accent-green)' : '#FF6B6B'],
            ['Amount', `$${amount} USDC`, 'var(--text-primary)'],
            ['Shares', shares, 'var(--text-primary)'],
            ['Avg Price', `${side === 'YES' ? market.yes : 100 - market.yes}¢`, 'var(--text-primary)'],
            ['Max Payout', `$${payout}`, 'var(--accent-green)'],
            ['Network Fee', '~$0.001', 'var(--text-secondary)'],
          ].map(([k, v, color]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{k}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color }}>{v}</span>
            </div>
          ))}
        </div>

        <div style={{
          padding: '10px 14px', borderRadius: 8, marginBottom: 20,
          background: 'rgba(153,69,255,0.06)',
          border: '1px solid rgba(153,69,255,0.15)',
          fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6,
        }}>
          This transaction will be signed by your wallet and submitted to Solana mainnet.
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '12px', borderRadius: 10, border: '1px solid var(--border-subtle)',
            background: 'rgba(255,255,255,0.04)', color: 'var(--text-secondary)',
            fontSize: 14, fontWeight: 600, cursor: 'pointer',
          }}>
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            style={{
              flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: 14, fontWeight: 700, transition: 'opacity 0.2s',
              background: side === 'YES'
                ? 'linear-gradient(135deg, #14F195, #00D1FF)'
                : 'linear-gradient(135deg, #FF6B6B, #FF4040)',
              color: '#000',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Waiting for wallet…' : `Confirm Buy ${side}`}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Toast Notification ── */
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
      padding: '14px 20px', borderRadius: 12,
      background: type === 'success' ? 'rgba(20,241,149,0.12)' : 'rgba(255,107,107,0.12)',
      border: `1px solid ${type === 'success' ? 'rgba(20,241,149,0.3)' : 'rgba(255,107,107,0.3)'}`,
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      display: 'flex', alignItems: 'center', gap: 10,
      animation: 'fadeUp 0.3s ease',
      maxWidth: 360,
    }}>
      <span style={{ fontSize: 18 }}>{type === 'success' ? '✓' : '✕'}</span>
      <span style={{ fontSize: 13, fontWeight: 600, color: type === 'success' ? 'var(--accent-green)' : '#FF6B6B' }}>
        {message}
      </span>
    </div>
  );
}

/* ══════════ MAIN DASHBOARD ══════════ */
export default function DashboardPage() {
  const { connected, publicKey, select, disconnect, connecting, wallets } = useWallet();
  const { connection } = useConnection();

  const [balance, setBalance] = useState(null);
  const [activeTab, setActiveTab] = useState('markets');
  const [activeCat, setActiveCat] = useState('All');
  const [tradeMarket, setTradeMarket] = useState(MARKETS[0]);
  const [tradeSide, setTradeSide] = useState('YES');
  const [tradeAmt, setTradeAmt] = useState('');
  const [walletModal, setWalletModal] = useState(false);
  const [tradeModal, setTradeModal] = useState(false);
  const [tradePending, setTradePending] = useState(false);
  const [toast, setToast] = useState(null);

  /* Fetch SOL balance when wallet connects */
  useEffect(() => {
    if (!connected || !publicKey) { setBalance(null); return; }
    connection.getBalance(publicKey).then(lamports => {
      setBalance((lamports / LAMPORTS_PER_SOL).toFixed(4));
    }).catch(() => setBalance('—'));
  }, [connected, publicKey, connection]);

  /* Shorten wallet address */
  const shortAddr = publicKey
    ? `${publicKey.toBase58().slice(0, 4)}…${publicKey.toBase58().slice(-4)}`
    : null;

  /* Handle wallet selection from modal */
  const handleSelectWallet = useCallback((name) => {
    const found = wallets.find(w => w.adapter.name === name);
    if (found) {
      if (found.readyState !== 'Installed' && found.readyState !== 'Loadable') {
        window.open(found.adapter.url, '_blank');
        return;
      }
      select(name);
    }
    setWalletModal(false);
  }, [wallets, select]);

  /* Handle trade submit */
  const handleTrade = () => {
    if (!connected) { setWalletModal(true); return; }
    if (!tradeAmt || parseFloat(tradeAmt) <= 0) {
      setToast({ message: 'Enter an amount to trade', type: 'error' });
      return;
    }
    setTradeModal(true);
  };

  /* Confirm trade — in production this sends a real tx to the protocol program */
  const confirmTrade = async () => {
    setTradePending(true);
    await new Promise(r => setTimeout(r, 1800)); // simulate wallet signing delay
    setTradePending(false);
    setTradeModal(false);
    setTradeAmt('');
    setToast({
      message: `Order placed: ${tradeAmt} USDC on ${tradeSide} for "${tradeMarket.title.slice(0, 30)}…"`,
      type: 'success',
    });
  };

  const filtered = activeCat === 'All' ? MARKETS : MARKETS.filter(m => m.category === activeCat);
  const price = tradeSide === 'YES' ? tradeMarket.yes : 100 - tradeMarket.yes;
  const shares = tradeAmt ? Math.floor(parseFloat(tradeAmt) / (price / 100)) : 0;
  const payout = shares.toFixed(2);

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>

      {/* ── TOP NAV ── */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 60, background: 'rgba(7,8,10,0.9)',
        backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border-subtle)',
        display: 'flex', alignItems: 'center', padding: '0 24px', gap: 16,
      }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
          <img src="/logo.png" alt="DEMM Logo" style={{ width: 28, height: 28, borderRadius: 7, display: 'block' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>DEMM</span>
        </a>

        <nav style={{ display: 'flex', gap: 2, flex: 1 }}>
          {[['markets', 'Markets'], ['portfolio', 'Portfolio'], ['leaderboard', 'Leaderboard']].map(([key, label]) => (
            <button key={key} onClick={() => setActiveTab(key)} style={{
              padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer',
              fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
              background: activeTab === key ? 'rgba(153,69,255,0.12)' : 'transparent',
              color: activeTab === key ? 'var(--accent-purple)' : 'var(--text-tertiary)',
            }}>{label}</button>
          ))}
        </nav>

        {/* Wallet button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {connected && balance !== null && (
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>SOL Balance</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-green)' }}>{balance} SOL</div>
            </div>
          )}
          <button
            onClick={() => connected ? disconnect() : setWalletModal(true)}
            disabled={connecting}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer',
              fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
              background: connected ? 'rgba(20,241,149,0.1)' : 'var(--gradient-solana)',
              color: connected ? 'var(--accent-green)' : '#000',
              border: connected ? '1px solid rgba(20,241,149,0.25)' : 'none',
            }}
          >
            <div style={{
              width: 7, height: 7, borderRadius: '50%',
              background: connected ? 'var(--accent-green)' : 'rgba(0,0,0,0.4)',
            }}/>
            {connecting ? 'Connecting…' : connected ? shortAddr : 'Connect Wallet'}
          </button>
        </div>
      </header>

      {/* ── MAIN ── */}
      <div style={{ paddingTop: 60, display: 'flex', minHeight: '100vh' }}>

        {/* ── LEFT ── */}
        <main style={{ flex: 1, minWidth: 0, padding: '24px 20px' }}>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
            {[
              ['Total Volume', '$42.8M', '+8.2%', true],
              ['Active Markets', '1,247', '+12', true],
              ['Your P&L', connected ? '+$22.80' : '—', connected ? '+18.3%' : '', connected],
              ['Open Positions', connected ? '3' : '—', '', null],
            ].map(([label, val, sub, up]) => (
              <div key={label} style={{
                padding: '14px 18px', borderRadius: 12,
                border: '1px solid var(--border-subtle)', background: 'var(--bg-card)',
              }}>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>{label}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{val}</div>
                {sub && <div style={{ fontSize: 11, color: up ? 'var(--accent-green)' : '#FF6B6B', marginTop: 4 }}>{sub}</div>}
              </div>
            ))}
          </div>

          {/* Markets Tab */}
          {activeTab === 'markets' && (
            <>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                {CATEGORIES.map(cat => (
                  <button key={cat} onClick={() => setActiveCat(cat)} style={{
                    padding: '6px 14px', borderRadius: 20, border: 'none', cursor: 'pointer',
                    fontSize: 12, fontWeight: 500, transition: 'all 0.2s',
                    background: activeCat === cat ? 'var(--accent-purple)' : 'rgba(255,255,255,0.04)',
                    color: activeCat === cat ? '#fff' : 'var(--text-tertiary)',
                  }}>{cat}</button>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {filtered.map(m => (
                  <div
                    key={m.id}
                    onClick={() => setTradeMarket(m)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 16,
                      padding: '14px 18px', borderRadius: 12,
                      border: `1px solid ${tradeMarket?.id === m.id ? 'rgba(153,69,255,0.3)' : 'var(--border-subtle)'}`,
                      background: tradeMarket?.id === m.id ? 'rgba(153,69,255,0.05)' : 'var(--bg-card)',
                      cursor: 'pointer', transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => {
                      if (tradeMarket?.id !== m.id) {
                        e.currentTarget.style.borderColor = 'rgba(153,69,255,0.2)';
                        e.currentTarget.style.background = 'var(--bg-card-hover)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (tradeMarket?.id !== m.id) {
                        e.currentTarget.style.borderColor = 'var(--border-subtle)';
                        e.currentTarget.style.background = 'var(--bg-card)';
                      }
                    }}
                  >
                    <span style={{
                      padding: '3px 8px', borderRadius: 4, fontSize: 10, fontWeight: 600,
                      background: 'rgba(153,69,255,0.1)', color: 'var(--accent-purple)', flexShrink: 0,
                    }}>{m.category}</span>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', display: 'flex', gap: 6, alignItems: 'center' }}>
                        {m.title} {m.hot && <span style={{ fontSize: 10 }}>🔥</span>}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>
                        Vol: {m.vol} · Liquidity: {m.liquidity}
                      </div>
                    </div>

                    <div style={{ width: 80, flexShrink: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 10, color: 'var(--accent-green)' }}>YES</span>
                        <span style={{ fontSize: 10, color: '#FF6B6B' }}>NO</span>
                      </div>
                      <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,107,107,0.3)', overflow: 'hidden' }}>
                        <div style={{ width: `${m.yes}%`, height: '100%', background: 'var(--accent-green)', borderRadius: 2 }}/>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                      <span style={{
                        padding: '5px 12px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                        color: 'var(--accent-green)', background: 'rgba(20,241,149,0.08)',
                        border: '1px solid rgba(20,241,149,0.15)',
                      }}>{m.yes}¢</span>
                      <span style={{
                        padding: '5px 12px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                        color: '#FF6B6B', background: 'rgba(255,107,107,0.08)',
                        border: '1px solid rgba(255,107,107,0.15)',
                      }}>{100 - m.yes}¢</span>
                    </div>

                    <span style={{ fontSize: 12, fontWeight: 600, flexShrink: 0, color: m.up ? 'var(--accent-green)' : '#FF6B6B' }}>
                      {m.change}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Portfolio Tab */}
          {activeTab === 'portfolio' && (
            !connected ? (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>🔒</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Connect your wallet</div>
                <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 24 }}>to view your positions and portfolio</div>
                <button onClick={() => setWalletModal(true)} style={{
                  padding: '12px 28px', borderRadius: 10, border: 'none', cursor: 'pointer',
                  background: 'var(--gradient-solana)', color: '#000', fontSize: 14, fontWeight: 700,
                }}>Connect Wallet</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 4 }}>Open Positions</div>
                {POSITIONS.map((p, i) => (
                  <div key={i} style={{
                    padding: '16px 18px', borderRadius: 12,
                    border: '1px solid var(--border-subtle)', background: 'var(--bg-card)',
                    display: 'flex', alignItems: 'center', gap: 16,
                  }}>
                    <span style={{
                      padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, flexShrink: 0,
                      background: p.side === 'YES' ? 'rgba(20,241,149,0.1)' : 'rgba(255,107,107,0.1)',
                      color: p.side === 'YES' ? 'var(--accent-green)' : '#FF6B6B',
                      border: `1px solid ${p.side === 'YES' ? 'rgba(20,241,149,0.2)' : 'rgba(255,107,107,0.2)'}`,
                    }}>{p.side}</span>
                    <div style={{ flex: 1, fontSize: 13, color: 'var(--text-primary)' }}>{p.market}</div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{p.shares} shares · {p.entry}¢ → {p.current}¢</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-green)', marginTop: 2 }}>{p.pnl}</div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* Leaderboard Tab */}
          {activeTab === 'leaderboard' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                [1, 'cryptooracle.sol', 9847, 78, '🔮'],
                [2, 'macro_maven.sol', 9234, 74, '📈'],
                [3, 'sol_sage.sol', 8891, 71, '🧙'],
                [4, 'datawhale.sol', 8456, 69, '🐋'],
                [5, 'signal.sol', 8102, 67, '📡'],
                ...(connected ? [[6, shortAddr, 1240, 52, '⭐']] : []),
              ].map(([rank, name, score, win, icon]) => (
                <div key={rank} style={{
                  padding: '14px 18px', borderRadius: 12,
                  border: `1px solid ${rank <= 3 ? 'rgba(153,69,255,0.2)' : connected && name === shortAddr ? 'rgba(20,241,149,0.2)' : 'var(--border-subtle)'}`,
                  background: connected && name === shortAddr ? 'rgba(20,241,149,0.04)' : 'var(--bg-card)',
                  display: 'flex', alignItems: 'center', gap: 14,
                }}>
                  <span style={{
                    fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800,
                    color: rank <= 3 ? 'var(--accent-purple)' : 'var(--text-tertiary)', width: 28,
                  }}>#{rank}</span>
                  <div style={{
                    width: 34, height: 34, borderRadius: '50%', background: 'var(--gradient-solana)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                  }}>{icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: connected && name === shortAddr ? 'var(--accent-green)' : 'var(--text-primary)' }}>
                      {name} {connected && name === shortAddr && <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>(You)</span>}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>Win rate: {win}%</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}><GradientText>{Number(score).toLocaleString()}</GradientText></div>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* ── RIGHT: Trade Panel ── */}
        <aside style={{
          width: 300, flexShrink: 0,
          borderLeft: '1px solid var(--border-subtle)',
          background: 'var(--bg-secondary)',
          padding: '24px 18px',
          position: 'sticky', top: 60,
          height: 'calc(100vh - 60px)', overflowY: 'auto',
        }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 16 }}>
            Trade
          </div>

          {/* Selected Market */}
          <div style={{
            padding: '12px 14px', borderRadius: 10,
            background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', marginBottom: 16,
          }}>
            <div style={{ fontSize: 11, color: 'var(--accent-purple)', marginBottom: 4 }}>{tradeMarket.category}</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.4 }}>{tradeMarket.title}</div>
          </div>

          {/* YES / NO Toggle */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {['YES', 'NO'].map(side => (
              <button key={side} onClick={() => setTradeSide(side)} style={{
                flex: 1, padding: '10px', borderRadius: 8, cursor: 'pointer',
                fontSize: 13, fontWeight: 700, transition: 'all 0.2s',
                background: tradeSide === side
                  ? (side === 'YES' ? 'rgba(20,241,149,0.15)' : 'rgba(255,107,107,0.15)')
                  : 'rgba(255,255,255,0.04)',
                color: tradeSide === side
                  ? (side === 'YES' ? 'var(--accent-green)' : '#FF6B6B')
                  : 'var(--text-tertiary)',
                border: tradeSide === side
                  ? `1px solid ${side === 'YES' ? 'rgba(20,241,149,0.3)' : 'rgba(255,107,107,0.3)'}`
                  : '1px solid var(--border-subtle)',
              }}>
                {side} · {side === 'YES' ? tradeMarket.yes : 100 - tradeMarket.yes}¢
              </button>
            ))}
          </div>

          {/* Amount */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 8 }}>Amount (USDC)</div>
            <input
              type="number"
              placeholder="0.00"
              value={tradeAmt}
              onChange={e => setTradeAmt(e.target.value)}
              style={{
                width: '100%', padding: '12px 14px', borderRadius: 8,
                border: '1px solid var(--border-accent)',
                background: 'var(--bg-card)', color: 'var(--text-primary)',
                fontSize: 16, fontWeight: 600, fontFamily: 'var(--font-display)', outline: 'none',
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(153,69,255,0.4)'}
              onBlur={e => e.target.style.borderColor = 'var(--border-accent)'}
            />
            <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              {['10', '25', '50', '100'].map(amt => (
                <button key={amt} onClick={() => setTradeAmt(amt)} style={{
                  flex: 1, padding: '5px 0', borderRadius: 6,
                  border: '1px solid var(--border-subtle)',
                  background: tradeAmt === amt ? 'rgba(153,69,255,0.1)' : 'rgba(255,255,255,0.04)',
                  color: tradeAmt === amt ? 'var(--accent-purple)' : 'var(--text-tertiary)',
                  fontSize: 11, cursor: 'pointer',
                }}>
                  ${amt}
                </button>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          {tradeAmt && parseFloat(tradeAmt) > 0 && (
            <div style={{
              padding: '12px 14px', borderRadius: 8, background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)', marginBottom: 16,
              display: 'flex', flexDirection: 'column', gap: 8,
            }}>
              {[
                ['Shares', shares],
                ['Avg Price', `${price}¢`],
                ['Max Payout', `$${payout}`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{v}</span>
                </div>
              ))}
            </div>
          )}

          {/* Buy Button */}
          <button
            onClick={handleTrade}
            style={{
              width: '100%', padding: '13px', borderRadius: 10, border: 'none',
              cursor: 'pointer', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-body)',
              background: !connected
                ? 'var(--gradient-solana)'
                : tradeSide === 'YES'
                  ? 'linear-gradient(135deg, #14F195, #00D1FF)'
                  : 'linear-gradient(135deg, #FF6B6B, #FF4040)',
              color: '#000', transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            {!connected
              ? 'Connect Wallet to Trade'
              : `Buy ${tradeSide}${tradeAmt ? ` · $${tradeAmt}` : ''}`}
          </button>

          {/* Divider + Market Info */}
          <div style={{ borderTop: '1px solid var(--border-subtle)', margin: '20px 0' }}/>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 }}>
            Market Info
          </div>
          {[
            ['Volume', tradeMarket.vol],
            ['Liquidity', tradeMarket.liquidity],
            ['24h Change', tradeMarket.change],
            ['Category', tradeMarket.category],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{k}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{v}</span>
            </div>
          ))}
        </aside>
      </div>

      {/* ── MODALS ── */}
      {walletModal && (
        <WalletModal onClose={() => setWalletModal(false)} onSelect={handleSelectWallet} />
      )}
      {tradeModal && (
        <TradeModal
          market={tradeMarket}
          side={tradeSide}
          amount={tradeAmt}
          shares={shares}
          payout={payout}
          loading={tradePending}
          onConfirm={confirmTrade}
          onClose={() => setTradeModal(false)}
        />
      )}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
