'use client';

import Header from '@/components/Header';
import HeroDashboard from '@/components/HeroDashboard';
import {
  GradientText,
  Button,
  SectionLabel,
  SectionTitle,
  SectionSub,
} from '@/components/ui';
import {
  FeatureCard,
  StepCard,
  CompRow,
  FAQItem,
  ReputationCard,
} from '@/components/Cards';

const container = { maxWidth: 1160, margin: '0 auto', padding: '0 24px' };

export default function Home() {

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .header-desktop-nav { display: none !important; }
          .header-mobile-burger { display: block !important; }
          .hero-grid { flex-direction: column !important; text-align: center !important; align-items: center !important; }
          .hero-dashboard { margin-top: 40px !important; }
          .hero-stats { justify-content: center !important; }
          .hero-ctas { justify-content: center !important; }
          .features-grid { grid-template-columns: 1fr !important; }
          .steps-row { flex-direction: column !important; }
          .categories-grid { grid-template-columns: 1fr !important; }
          .comp-table { overflow-x: auto; }
          .rep-layout { flex-direction: column !important; }
          .rep-grid { grid-template-columns: 1fr !important; }
          .trust-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
          .cta-input-row { flex-direction: column !important; }
        }
        @media (min-width: 769px) {
          .header-mobile-burger { display: none !important; }
        }
      `}</style>

      <Header />

      {/* ══════════ HERO ══════════ */}
      <section style={{ position: 'relative', paddingTop: 140, paddingBottom: 100, overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            top: -200,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 900,
            height: 900,
            background: 'var(--gradient-glow)',
            pointerEvents: 'none',
            opacity: 0.6,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 80,
            right: -100,
            width: 500,
            height: 500,
            background: 'radial-gradient(ellipse, rgba(20,241,149,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={container}>
          <div
            className="hero-grid"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 60 }}
          >
            <div style={{ flex: 1, maxWidth: 540 }}>
              <h1
                className="fade-up stagger-1"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(36px, 5.5vw, 64px)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  marginTop: 24,
                  marginBottom: 20,
                }}
              >
                Trade Collective
                <br />
                <GradientText>Intelligence</GradientText>
              </h1>
              <p
                className="fade-up stagger-2"
                style={{
                  fontSize: 'clamp(16px, 2vw, 19px)',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                  marginBottom: 32,
                  maxWidth: 480,
                }}
              >
                Decentralized Market Maker lets you trade real-world event probabilities on Solana, with
                sub-second execution, near-zero fees, transparent resolution, and community-built
                markets.
              </p>
              <div
                className="fade-up stagger-3 hero-ctas"
                style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
              >
                <Button href="/dashboard">
                  Launch App →
                </Button>
                <Button variant="secondary" href="/docs">Read Documentation</Button>
              </div>
              <div
                className="fade-up stagger-4 hero-stats"
                style={{ display: 'flex', gap: 24, marginTop: 36 }}
              >
                {[
                  ['400ms', 'Avg. Settlement'],
                  ['$0.001', 'Avg. Fee'],
                  ['100%', 'Onchain'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      {v}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-dashboard fade-up stagger-3" style={{ flex: '0 0 auto' }}>
              <HeroDashboard />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TICKER ══════════ */}
      <div
        style={{
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '12px 0',
          overflow: 'hidden',
          background: 'rgba(255,255,255,0.01)',
        }}
      >
        <div style={{ display: 'flex', animation: 'marquee 30s linear infinite', width: '200%' }}>
          {[0, 1].map((i) => (
            <div
              key={i}
              style={{ display: 'flex', gap: 40, minWidth: '50%', justifyContent: 'space-around' }}
            >
              {[
                ['BTC / $150K', '67%', '+2.3%', true],
                ['SOL / ETH Flip', '23%', '-1.1%', false],
                ['Fed Rate Cut Q3', '54%', '+4.8%', true],
                ['ETF Approval 2026', '72%', '+0.5%', true],
                ['SpaceX Mars cargo launch', '38%', '-2.2%', false],
                ['Mars Mission 2030', '15%', '+0.9%', true],
              ].map(([n, p, c, up]) => (
                <span
                  key={n + i}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 12,
                    color: 'var(--text-tertiary)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{n}</span>
                  <span style={{ fontWeight: 600, color: up ? 'var(--accent-green)' : '#FF6B6B' }}>
                    {p}
                  </span>
                  <span style={{ color: up ? 'var(--accent-green)' : '#FF6B6B', fontSize: 11 }}>
                    {c}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ══════════ WHY IT MATTERS ══════════ */}
      <section style={{ padding: '100px 0' }}>
        <div style={container}>
          <div style={{ maxWidth: 640 }}>
            <SectionLabel>The Problem</SectionLabel>
            <SectionTitle>
              Information is broken.
              <br />
              Markets fix it.
            </SectionTitle>
            <SectionSub style={{ marginTop: 20 }}>
              Feeds are noisy. Opinions are fragmented. Pundits are wrong. Prediction markets
              aggregate collective intelligence into a single honest signal, a price that reflects
              what people actually believe, backed by real stakes.
            </SectionSub>
            <SectionSub style={{ marginTop: 16 }}>
              But today&apos;s prediction markets are slow, expensive, centralized, and limited to a
              handful of pre-approved topics. The infrastructure for open, community-driven
              intelligence markets doesn&apos;t exist yet.
            </SectionSub>
            <p
              style={{
                fontSize: 17,
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginTop: 24,
                fontFamily: 'var(--font-display)',
              }}
            >
              Until now.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════ WHY DECENTRALIZED MARKET ══════════ */}
      <section style={{ padding: '80px 0 100px', background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(153,69,255,0.07) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            pointerEvents: 'none',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)',
          }}
        />
        <div style={container}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <SectionLabel>Why Decentralized Market Maker</SectionLabel>
            <SectionTitle style={{ margin: '0 auto' }}>
              Built different.
              <br />
              Built on <GradientText>Solana</GradientText>.
            </SectionTitle>
            <SectionSub style={{ margin: '16px auto 0', textAlign: 'center' }}>
              A new protocol designed for speed, transparency, and open market participation.
            </SectionSub>
          </div>
          <div
            className="features-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: 16,
            }}
          >
            {[
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9945FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
                'Solana Speed',
                'Sub-second finality means your trades settle before you blink. No waiting, no congestion, no compromises.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14F195" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5C9.5 9 10.2 8 12 8s2.5 1 2.5 1.5c0 2-5 2-5 4 0 1 1.5 2.5 2.5 2.5s2.5-.8 2.5-1.5"/></svg>,
                'Near-Zero Fees',
                'Fraction-of-a-cent transactions. Trade as frequently as you want without watching your edge erode to gas costs.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9945FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>,
                'Creator Markets',
                'Anyone can propose and curate markets. Creators build audiences around their domain expertise.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00D1FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
                'Transparent Resolution',
                'Every market resolution is sourced, visible, and disputable. No black boxes. No trust-me moments.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9945FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
                'Onchain Reputation',
                'Your track record lives onchain. Earn credibility as a forecaster, creator, or resolver and get rewarded for it.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14F195" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
                'Social Forecasting',
                'Follow top predictors, share positions, and discover high-signal markets through your network.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00D1FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
                'Deep Liquidity',
                'Hybrid AMM + orderbook design ensures tight spreads and real depth, even in niche markets.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9945FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
                'Community Discovery',
                'Markets surface through community upvotes and engagement, not just editorial selection.',
              ],
            ].map(([icon, title, desc], i) => (
              <FeatureCard key={title} icon={icon} title={title} desc={desc} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section id="how-it-works" style={{ padding: '100px 0' }}>
        <div style={container}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <SectionLabel>How It Works</SectionLabel>
            <SectionTitle>
              Four steps to <GradientText>smarter markets</GradientText>
            </SectionTitle>
          </div>
          <div
            className="steps-row"
            style={{
              display: 'flex',
              gap: 20,
              justifyContent: 'center',
              flexWrap: 'wrap',
              position: 'relative',
            }}
          >
            {[
              ['1', 'Connect Wallet', 'Link your Solana wallet: Phantom, Backpack, or any supported provider. Takes seconds.'],
              ['2', 'Choose a Market', 'Browse trending, new, or niche markets across crypto, politics, sports, culture, and more.'],
              ['3', 'Take a Position', 'Buy Yes or No shares at the current market probability. Your price reflects your conviction.'],
              ['4', 'Claim Rewards', 'When the market resolves, correct positions pay out. Transparent, onchain, instant.'],
            ].map(([n, t, d], i) => (
              <StepCard key={n} num={n} title={t} desc={d} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ LIVE MARKETS ══════════ */}
      <section id="markets" style={{ padding: '80px 0 100px', background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(153,69,255,0.3), rgba(20,241,149,0.3), transparent)' }} />
        <div style={container}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <SectionLabel>Live Markets</SectionLabel>
              <SectionTitle style={{ margin: 0 }}>
                What the crowd<br />is betting <GradientText>right now</GradientText>
              </SectionTitle>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['All', 'Crypto', 'Politics', 'Macro', 'Science'].map((cat, i) => (
                <span key={cat} style={{
                  padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  background: i === 0 ? 'var(--gradient-solana)' : 'rgba(255,255,255,0.05)',
                  color: i === 0 ? '#000' : 'var(--text-tertiary)',
                  border: i === 0 ? 'none' : '1px solid var(--border-subtle)',
                  transition: 'all 0.2s',
                }}>{cat}</span>
              ))}
            </div>
          </div>

          {/* Featured large market */}
          <div style={{
            borderRadius: 20, border: '1px solid rgba(153,69,255,0.25)', background: 'var(--bg-card)',
            padding: '28px 32px', marginBottom: 16, position: 'relative', overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(153,69,255,0.06) 0%, rgba(7,8,10,0.8) 60%)',
          }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: 300, height: 300, background: 'radial-gradient(ellipse, rgba(153,69,255,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
              <div style={{ flex: '1 1 380px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(153,69,255,0.15)', color: '#9945FF', letterSpacing: 0.5 }}>CRYPTO</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#14F195' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#14F195', display: 'inline-block', animation: 'pulse 2s ease-in-out infinite' }} />
                    LIVE · 4,821 traders
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: 20 }}>
                  Will Bitcoin hit $150,000 before December 31, 2025?
                </h3>
                <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
                  <div style={{ flex: 1, padding: '14px 16px', borderRadius: 12, background: 'rgba(20,241,149,0.08)', border: '1px solid rgba(20,241,149,0.2)', textAlign: 'center' }}>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 600, marginBottom: 4, letterSpacing: 0.5 }}>YES</div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: '#14F195', fontFamily: 'var(--font-display)' }}>67¢</div>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>67% chance</div>
                  </div>
                  <div style={{ flex: 1, padding: '14px 16px', borderRadius: 12, background: 'rgba(255,107,107,0.06)', border: '1px solid rgba(255,107,107,0.15)', textAlign: 'center' }}>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 600, marginBottom: 4, letterSpacing: 0.5 }}>NO</div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: '#FF6B6B', fontFamily: 'var(--font-display)' }}>33¢</div>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>33% chance</div>
                  </div>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: '67%', borderRadius: 3, background: 'linear-gradient(90deg, #14F195, #9945FF)' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 160 }}>
                {[['Volume', '$2.4M'], ['Liquidity', '$340K'], ['Closes in', '187 days'], ['Trades', '48,291']].map(([l, v]) => (
                  <div key={l}>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 600, letterSpacing: 0.4 }}>{l}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Grid of smaller markets */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 12 }}>
            {[
              { tag: 'POLITICS', title: 'US Presidential Election 2028: Democratic candidate wins?', yes: 54, vol: '$1.8M', traders: 3102 },
              { tag: 'MACRO', title: 'Federal Reserve cuts rates at least twice before Q4 2025?', yes: 48, vol: '$920K', traders: 1847 },
              { tag: 'SCIENCE', title: 'Will a crewed mission enter Mars orbit by end of 2028?', yes: 18, vol: '$640K', traders: 2210 },
              { tag: 'CRYPTO', title: 'Will Solana flip Ethereum by market cap in 2025?', yes: 31, vol: '$1.1M', traders: 2890 },
              { tag: 'MACRO', title: 'US recession officially declared in 2025?', yes: 42, vol: '$530K', traders: 994 },
              { tag: 'TECH', title: 'Will a commercial quantum system reach a major benchmark by 2027?', yes: 73, vol: '$410K', traders: 1560 },
            ].map(({ tag, title, yes, vol, traders }, i) => {
              const tagColors = { 'CRYPTO': '#9945FF', 'POLITICS': '#00D1FF', 'MACRO': '#14F195', 'SCIENCE': '#FF6B6B', 'TECH': '#FDBA74' };
              const color = tagColors[tag] || '#9945FF';
              return (
                <div key={i} style={{
                  padding: '20px', borderRadius: 16, border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-card)', cursor: 'pointer', transition: 'all 0.25s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}30`; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.3)`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{ padding: '3px 9px', borderRadius: 5, fontSize: 10, fontWeight: 700, letterSpacing: 0.5, background: `${color}15`, color }}>{tag}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{traders.toLocaleString()} traders</span>
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.45, marginBottom: 16, minHeight: 44 }}>{title}</p>
                  <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.05)', overflow: 'hidden', marginBottom: 12 }}>
                    <div style={{ height: '100%', width: `${yes}%`, borderRadius: 2, background: yes > 50 ? 'linear-gradient(90deg,#14F195,#9945FF)' : 'linear-gradient(90deg,#FF6B6B,#9945FF)' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: 12 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#14F195' }}>YES {yes}¢</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#FF6B6B' }}>NO {100 - yes}¢</span>
                    </div>
                    <span style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 600 }}>{vol} vol.</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Button href="/dashboard">Explore All Markets →</Button>
          </div>
        </div>
      </section>

      {/* ══════════ COMPARISON ══════════ */}
      <section style={{ padding: '100px 0' }}>
        <div style={{ ...container, maxWidth: 800 }}>
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <SectionLabel>The Advantage</SectionLabel>
            <SectionTitle>
              A new standard for <GradientText>prediction markets</GradientText>
            </SectionTitle>
          </div>
          <div
            className="comp-table"
            style={{
              borderRadius: 16,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: 16,
                padding: '16px 24px',
                borderBottom: '1px solid var(--border-accent)',
                background: 'rgba(255,255,255,0.02)',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-tertiary)' }}>
                Feature
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, textAlign: 'center' }}>
                <GradientText>Decentralized Market Maker</GradientText>
              </span>
              <span
                style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-tertiary)', textAlign: 'center' }}
              >
                Legacy Platforms
              </span>
            </div>
            <div style={{ padding: '8px 24px' }}>
              {[
                ['Settlement Speed', 'Sub-second', 'Minutes to hours'],
                ['Transaction Cost', '< $0.01', '$1 – $5+'],
                ['Market Creation', 'Community & creators', 'Platform-controlled'],
                ['Resolution', 'Transparent + disputable', 'Opaque'],
                ['Reputation System', 'Onchain, portable', 'None'],
                ['Social Layer', 'Built-in', 'Not available'],
                ['Chain', 'Solana-native', 'Polygon / Offchain'],
              ].map(([l, u, t]) => (
                <CompRow key={l} label={l} us={u} them={t} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ REPUTATION / SOCIAL LAYER ══════════ */}
      <section style={{ padding: '80px 0 100px', background: 'var(--bg-secondary)' }}>
        <div style={container}>
          <div
            className="rep-layout"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 60, alignItems: 'flex-start' }}
          >
            <div style={{ flex: '1 1 360px' }}>
              <SectionLabel>Reputation Layer</SectionLabel>
              <SectionTitle>
                Your reputation
                <br />
                is your <GradientText>edge</GradientText>
              </SectionTitle>
              <SectionSub style={{ marginTop: 16 }}>
                Decentralized Market Maker isn&apos;t a feed of anonymous bets. It&apos;s a market network
                where your track record, expertise, and community standing are visible,
                verifiable, and valuable.
              </SectionSub>
              <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                {[
                  'Top Forecasters',
                  'Creator Profiles',
                  'Reputation Scores',
                  'Leaderboards',
                  'Trending Markets',
                  'Follow Signals',
                ].map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 8,
                      fontSize: 13,
                      fontWeight: 500,
                      color: 'var(--text-secondary)',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="rep-grid" style={{ flex: '1 1 340px', display: 'grid', gap: 10 }}>
              {[
                [1, 'cryptooracle.sol', 9847, 78, '🔮'],
                [2, 'macro_maven.sol', 9234, 74, '📈'],
                [3, 'sol_sage.sol', 8891, 71, '🧙'],
                [4, 'datawhale.sol', 8456, 69, '🐋'],
                [5, 'signal.sol', 8102, 67, '📡'],
              ].map(([rank, name, score, win, icon], i) => (
                <ReputationCard
                  key={rank}
                  rank={rank}
                  name={name}
                  score={score}
                  win={win}
                  icon={icon}
                  delay={i * 80}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TRUST / TRANSPARENCY ══════════ */}
      <section style={{ padding: '100px 0' }}>
        <div style={container}>
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <SectionLabel>Trust & Transparency</SectionLabel>
            <SectionTitle>
              Protocol-grade <GradientText>infrastructure</GradientText>
            </SectionTitle>
            <SectionSub style={{ margin: '16px auto 0', textAlign: 'center' }}>
              Every rule, resolution source, and settlement is visible, verifiable, and disputable. No
              hidden mechanics. No backroom decisions.
            </SectionSub>
          </div>
          <div
            className="trust-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: 16,
            }}
          >
            {[
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9945FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
                'Transparent Rules',
                'Market parameters, resolution criteria, and timelines are defined upfront and visible to all participants before trading.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14F195" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>,
                'Onchain Settlement',
                'Every trade, resolution, and payout is executed and recorded on Solana. Fully auditable by anyone, anytime.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00D1FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>,
                'Dispute Mechanism',
                'Disagree with a resolution? Challenge it. A structured dispute process ensures fair outcomes with community and oracle input.',
              ],
              [
                <svg key="i" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9945FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
                'Protocol Security',
                'Built with battle-tested Solana programs, formal verification, and ongoing security audits by leading firms.',
              ],
            ].map(([icon, title, desc], i) => (
              <FeatureCard key={title} icon={icon} title={title} desc={desc} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section id="faq" style={{ padding: '100px 0' }}>
        <div style={{ ...container, maxWidth: 720 }}>
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <SectionLabel>FAQ</SectionLabel>
            <SectionTitle>Common questions</SectionTitle>
          </div>
          {[
            ['What is Decentralized Market Maker?', 'Decentralized Market Maker is a Solana-native prediction market protocol where users trade the probability of real-world events. It combines the accuracy of prediction markets with social features, creator-driven market generation, and transparent onchain resolution.'],
            ['How is it different from Polymarket?', 'Decentralized Market Maker is built on Solana for sub-second settlement and near-zero fees. Beyond performance, it introduces community-led market curation, onchain reputation scores, a discovery layer, and transparent participation flows, making it more than a simple trading venue.'],
            ['Why build on Solana?', 'Solana offers sub-second finality, extremely low transaction costs, and a thriving ecosystem of wallets, DeFi protocols, and active users. For a prediction market that requires frequent, low-value transactions, Solana\'s architecture is the ideal foundation.'],
            ['What kinds of markets will be available?', 'Markets will span crypto, politics, macro economics, sports, culture, science, and community topics. Beyond editorial curation, community members can propose and curate new markets in virtually any category.'],
            ['How are markets resolved?', 'Each market specifies its resolution source and criteria upfront. Resolution is executed transparently onchain, with a structured dispute process for contested outcomes. Oracle integration ensures reliable data feeds for automated resolution.'],
            ['Is there a token?', 'Token details have not been announced. Follow our official channels to be the first to learn about any ecosystem incentive plans as they develop.'],
            ['Can creators launch their own markets?', 'Yes. Creators can propose markets, build audiences around their domain expertise, and earn reputation and rewards based on the quality and engagement of their markets.'],
            ['When is the public launch?', 'We\'re currently in private development with a phased rollout planned. Follow our channels for the latest updates on our public launch timeline.'],
          ].map(([q, a], i) => (
            <FAQItem key={q} q={q} a={a} delay={i * 50} />
          ))}
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer
        style={{
          borderTop: '1px solid var(--border-subtle)',
          padding: '60px 0 40px',
          background: 'var(--bg-secondary)',
        }}
      >
        <div style={container}>
          <div
            className="footer-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 1fr',
              gap: 48,
              marginBottom: 48,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <img
                  src="/logo.png"
                  alt="DEMM Logo"
                  style={{ width: 28, height: 28, borderRadius: 7, display: 'block' }}
                />
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>
                  Decentralized Market Maker
                </span>
              </div>
              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: 'var(--text-tertiary)',
                  maxWidth: 280,
                }}
              >
                The market signal layer of Solana. Trade collective intelligence on the fastest,
                most transparent prediction market protocol.
              </p>
            </div>
            {[
              ['Product', [['Explore Markets', '#'], ['How It Works', '#how-it-works'], ['Documentation', '/docs'], ['API Docs', '#']]],
              ['Community', [['Twitter / X', 'https://x.com/demmfun'], ['Discord', '#'], ['Telegram', '#'], ['Blog', '#']]],
              ['Company', [['About', '#'], ['Careers', '#'], ['Brand Kit', '#'], ['Contact', '#']]],
            ].map(([title, links]) => (
              <div key={title}>
                <h4
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                    marginBottom: 16,
                    letterSpacing: 0.3,
                  }}
                >
                  {title}
                </h4>
                {links.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    style={{
                      display: 'block',
                      fontSize: 13,
                      color: 'var(--text-tertiary)',
                      textDecoration: 'none',
                      marginBottom: 10,
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => (e.target.style.color = 'var(--text-primary)')}
                    onMouseLeave={(e) => (e.target.style.color = 'var(--text-tertiary)')}
                  >
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div
            style={{
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: 24,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <p style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
              © 2026 Decentralized Market Maker. All rights reserved.
            </p>
            <p
              style={{
                fontSize: 11,
                color: 'var(--text-tertiary)',
                maxWidth: 500,
                lineHeight: 1.5,
              }}
            >
              This platform involves financial risk. Prediction market trading may not be available in
              all jurisdictions. Users are responsible for compliance with local regulations. This is
              not financial advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
