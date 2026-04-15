'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroDashboard from '@/components/HeroDashboard';
import {
  GradientText,
  Badge,
  Button,
  SectionLabel,
  SectionTitle,
  SectionSub,
} from '@/components/ui';
import {
  FeatureCard,
  StepCard,
  CategoryCard,
  CompRow,
  FAQItem,
  ReputationCard,
} from '@/components/Cards';

const container = { maxWidth: 1160, margin: '0 auto', padding: '0 24px' };

export default function Home() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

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
              <div className="fade-up">
                <Badge>Built on Solana · Launching Soon</Badge>
              </div>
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
                Decentralized Market lets you trade real-world event probabilities on Solana — with
                sub-second execution, near-zero fees, transparent resolution, and community-built
                markets.
              </p>
              <div
                className="fade-up stagger-3 hero-ctas"
                style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
              >
                <Button
                  onClick={() =>
                    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Join Waitlist →
                </Button>
                <Button variant="secondary">Read Whitepaper</Button>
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
              aggregate collective intelligence into a single honest signal — a price that reflects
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
      <section style={{ padding: '80px 0 100px', background: 'var(--bg-secondary)' }}>
        <div style={container}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <SectionLabel>Why Decentralized Market</SectionLabel>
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
              ['⚡', 'Solana Speed', 'Sub-second finality means your trades settle before you blink. No waiting, no congestion, no compromises.'],
              ['💸', 'Near-Zero Fees', 'Fraction-of-a-cent transactions. Trade as frequently as you want without watching your edge erode to gas costs.'],
              ['🎨', 'Creator Markets', 'Anyone can propose and curate markets. Creators build audiences around their domain expertise.'],
              ['🔍', 'Transparent Resolution', 'Every market resolution is sourced, visible, and disputable. No black boxes. No trust-me moments.'],
              ['⭐', 'Onchain Reputation', 'Your track record lives onchain. Earn credibility as a forecaster, creator, or resolver — and get rewarded for it.'],
              ['🧠', 'Social Forecasting', 'Follow top predictors, share positions, and discover high-signal markets through your network.'],
              ['🌊', 'Deep Liquidity', 'Hybrid AMM + orderbook design ensures tight spreads and real depth, even in niche markets.'],
              ['🌐', 'Community Discovery', 'Markets surface through community upvotes and engagement, not just editorial selection.'],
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
              ['1', 'Connect Wallet', 'Link your Solana wallet — Phantom, Backpack, or any supported provider. Takes seconds.'],
              ['2', 'Choose a Market', 'Browse trending, new, or niche markets across crypto, politics, sports, culture, and more.'],
              ['3', 'Take a Position', 'Buy Yes or No shares at the current market probability. Your price reflects your conviction.'],
              ['4', 'Claim Rewards', 'When the market resolves, correct positions pay out. Transparent, onchain, instant.'],
            ].map(([n, t, d], i) => (
              <StepCard key={n} num={n} title={t} desc={d} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ MARKET CATEGORIES ══════════ */}
      <section id="markets" style={{ padding: '80px 0 100px', background: 'var(--bg-secondary)' }}>
        <div style={container}>
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <SectionLabel>Market Categories</SectionLabel>
            <SectionTitle>
              Trade probabilities on <GradientText>everything</GradientText>
            </SectionTitle>
            <SectionSub style={{ margin: '16px auto 0', textAlign: 'center' }}>
              From macro policy to meme coins, every category of human prediction lives onchain.
            </SectionSub>
          </div>
          <div
            className="categories-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 16,
            }}
          >
            {[
              ['Crypto', '₿', 'Will BTC hit $150K before year-end?', 67],
              ['Politics', '🏛', 'Who wins the next major election?', 54],
              ['Macro', '📊', 'Will the Fed cut rates in Q3?', 48],
              ['Sports', '⚽', 'Will the underdog win the championship?', 31],
              ['Culture', '🎬', 'Will this film gross $1B worldwide?', 42],
              ['Science', '🪐', 'Will a crewed mission enter Mars orbit by end of 2028?', 18],
              ['Community', '🗳', 'Will this Solana project hit 1M users?', 55],
            ].map(([name, icon, sample, prob], i) => (
              <CategoryCard key={name} name={name} icon={icon} sample={sample} prob={prob} delay={i * 60} />
            ))}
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
                <GradientText>Decentralized Market</GradientText>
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
                Decentralized Market isn&apos;t a feed of anonymous bets. It&apos;s a market network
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
              ['📜', 'Transparent Rules', 'Market parameters, resolution criteria, and timelines are defined upfront and visible to all participants before trading.'],
              ['🔗', 'Onchain Settlement', 'Every trade, resolution, and payout is executed and recorded on Solana. Fully auditable by anyone, anytime.'],
              ['⚖️', 'Dispute Mechanism', 'Disagree with a resolution? Challenge it. A structured dispute process ensures fair outcomes with community and oracle input.'],
              ['🛡', 'Protocol Security', 'Built with battle-tested Solana programs, formal verification, and ongoing security audits by leading firms.'],
            ].map(([icon, title, desc], i) => (
              <FeatureCard key={title} icon={icon} title={title} desc={desc} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ WAITLIST CTA ══════════ */}
      <section
        id="waitlist"
        style={{
          padding: '100px 0',
          background: 'var(--bg-secondary)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 800,
            height: 800,
            background: 'var(--gradient-glow)',
            pointerEvents: 'none',
            opacity: 0.4,
          }}
        />
        <div
          style={{
            ...container,
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            maxWidth: 640,
          }}
        >
          <SectionLabel>Early Access</SectionLabel>
          <SectionTitle style={{ marginBottom: 16 }}>
            Be first to trade the <GradientText>future</GradientText>
          </SectionTitle>
          <SectionSub style={{ margin: '0 auto 36px', textAlign: 'center' }}>
            Join the waitlist for early access. We&apos;re onboarding traders, creators, and ecosystem
            partners ahead of our public launch.
          </SectionSub>
          {submitted ? (
            <div
              className="fade-up"
              style={{
                padding: '20px 32px',
                borderRadius: 12,
                background: 'rgba(20,241,149,0.08)',
                border: '1px solid rgba(20,241,149,0.2)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{ fontSize: 20 }}>✓</span>
              <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-green)' }}>
                You&apos;re on the list. We&apos;ll be in touch.
              </span>
            </div>
          ) : (
            <div
              className="cta-input-row"
              style={{ display: 'flex', gap: 10, maxWidth: 480, margin: '0 auto' }}
            >
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  padding: '14px 18px',
                  borderRadius: 10,
                  border: '1px solid var(--border-accent)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: 15,
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  transition: 'border-color 0.3s',
                }}
                onFocus={(e) => (e.target.style.borderColor = 'rgba(153,69,255,0.4)')}
                onBlur={(e) => (e.target.style.borderColor = 'var(--border-accent)')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && email.includes('@')) setSubmitted(true);
                }}
              />
              <Button onClick={() => { if (email.includes('@')) setSubmitted(true); }}>
                Join Waitlist
              </Button>
            </div>
          )}
          <p style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 16 }}>
            Early access for traders, creators, and ecosystem partners. No spam.
          </p>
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
            ['What is Decentralized Market?', 'Decentralized Market is a Solana-native prediction market protocol where users trade the probability of real-world events. It combines the accuracy of prediction markets with social features, creator-driven market generation, and transparent onchain resolution.'],
            ['How is it different from Polymarket?', 'Decentralized Market is built on Solana for sub-second settlement and near-zero fees. Beyond performance, it introduces community-led market curation, onchain reputation scores, a discovery layer, and transparent participation flows, making it more than a simple trading venue.'],
            ['Why build on Solana?', 'Solana offers sub-second finality, extremely low transaction costs, and a thriving ecosystem of wallets, DeFi protocols, and active users. For a prediction market that requires frequent, low-value transactions, Solana\'s architecture is the ideal foundation.'],
            ['What kinds of markets will be available?', 'Markets will span crypto, politics, macro economics, sports, culture, science, and community topics. Beyond editorial curation, community members can propose and curate new markets in virtually any category.'],
            ['How are markets resolved?', 'Each market specifies its resolution source and criteria upfront. Resolution is executed transparently onchain, with a structured dispute process for contested outcomes. Oracle integration ensures reliable data feeds for automated resolution.'],
            ['Is there a token?', 'Token details have not been announced. Join the waitlist to be the first to learn about any ecosystem incentive plans as they develop.'],
            ['Can creators launch their own markets?', 'Yes. Creators can propose markets, build audiences around their domain expertise, and earn reputation and rewards based on the quality and engagement of their markets.'],
            ['When is the public launch?', 'We\'re currently in private development with a phased rollout planned. Waitlist members will receive early access ahead of the public launch. Follow our channels for the latest updates.'],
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
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 7,
                    background: 'var(--gradient-solana)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M2 11.5L5.5 8L8 10.5L14 4.5" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10 4.5H14V8.5" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>
                  Decentralized Market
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
              ['Product', ['Explore Markets', 'How It Works', 'Whitepaper', 'API Docs']],
              ['Community', ['Twitter / X', 'Discord', 'Telegram', 'Blog']],
              ['Company', ['About', 'Careers', 'Brand Kit', 'Contact']],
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
                {links.map((l) => (
                  <a
                    key={l}
                    href="#"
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
                    {l}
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
              © 2026 Decentralized Market. All rights reserved.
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
