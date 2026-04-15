'use client';

import { useState, useEffect, useRef } from 'react';
import { GradientText } from '@/components/ui';

/* ── Sidebar sections ── */
const SECTIONS = [
  {
    group: 'Getting Started',
    items: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'quickstart', label: 'Quick Start' },
      { id: 'how-it-works', label: 'How It Works' },
    ],
  },
  {
    group: 'Protocol',
    items: [
      { id: 'architecture', label: 'Architecture' },
      { id: 'market-creation', label: 'Market Creation' },
      { id: 'liquidity', label: 'Liquidity Model' },
      { id: 'resolution', label: 'Resolution & Disputes' },
    ],
  },
  {
    group: 'Participants',
    items: [
      { id: 'traders', label: 'Traders' },
      { id: 'creators', label: 'Market Creators' },
      { id: 'resolvers', label: 'Resolvers' },
      { id: 'reputation', label: 'Reputation System' },
    ],
  },
  {
    group: 'Economics',
    items: [
      { id: 'fees', label: 'Fee Structure' },
      { id: 'tokenomics', label: 'Tokenomics' },
      { id: 'incentives', label: 'Incentive Design' },
    ],
  },
  {
    group: 'Security',
    items: [
      { id: 'security', label: 'Security Model' },
      { id: 'audits', label: 'Audits' },
    ],
  },
  {
    group: 'Developers',
    items: [
      { id: 'sdk', label: 'SDK Reference' },
      { id: 'api', label: 'API Endpoints' },
      { id: 'roadmap', label: 'Roadmap' },
    ],
  },
];

/* ── Code block ── */
function Code({ children, language = '' }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ position: 'relative', marginBottom: 20 }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '8px 16px', borderRadius: '10px 10px 0 0',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid var(--border-subtle)',
        borderBottom: 'none',
      }}>
        <span style={{ fontSize: 11, color: 'var(--text-tertiary)', fontFamily: 'var(--font-body)' }}>
          {language}
        </span>
        <button
          onClick={() => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 11, color: copied ? 'var(--accent-green)' : 'var(--text-tertiary)',
            fontFamily: 'var(--font-body)',
          }}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre style={{
        margin: 0, padding: '16px',
        background: '#0A0C10',
        border: '1px solid var(--border-subtle)',
        borderRadius: '0 0 10px 10px',
        overflowX: 'auto',
        fontSize: 13,
        lineHeight: 1.7,
        color: '#E2E8F0',
        fontFamily: '"JetBrains Mono", "Fira Code", monospace',
      }}>
        <code>{children}</code>
      </pre>
    </div>
  );
}

/* ── Callout ── */
function Callout({ type = 'info', children }) {
  const styles = {
    info:    { bg: 'rgba(0,209,255,0.06)',    border: 'rgba(0,209,255,0.2)',    icon: 'ℹ', color: '#00D1FF' },
    warning: { bg: 'rgba(255,193,7,0.06)',    border: 'rgba(255,193,7,0.2)',    icon: '⚠', color: '#FFC107' },
    success: { bg: 'rgba(20,241,149,0.06)',   border: 'rgba(20,241,149,0.2)',   icon: '✓', color: '#14F195' },
  };
  const s = styles[type];
  return (
    <div style={{
      display: 'flex', gap: 12, padding: '14px 16px', borderRadius: 10, marginBottom: 20,
      background: s.bg, border: `1px solid ${s.border}`,
    }}>
      <span style={{ color: s.color, fontSize: 14, flexShrink: 0, marginTop: 1 }}>{s.icon}</span>
      <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>{children}</p>
    </div>
  );
}

/* ── Section heading ── */
function H2({ id, children }) {
  return (
    <h2 id={id} style={{
      fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700,
      color: 'var(--text-primary)', letterSpacing: '-0.02em',
      marginTop: 56, marginBottom: 16,
      paddingTop: 80, marginTop: -60, /* offset for sticky nav */
      scrollMarginTop: 80,
    }}>
      {children}
    </h2>
  );
}

function H3({ children }) {
  return (
    <h3 style={{
      fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600,
      color: 'var(--text-primary)', marginTop: 32, marginBottom: 10,
    }}>
      {children}
    </h3>
  );
}

function P({ children }) {
  return (
    <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 16 }}>
      {children}
    </p>
  );
}

function Li({ children }) {
  return (
    <li style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--text-secondary)', marginBottom: 6 }}>
      {children}
    </li>
  );
}

/* ── Table ── */
function Table({ headers, rows }) {
  return (
    <div style={{ overflowX: 'auto', marginBottom: 24 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: 'rgba(255,255,255,0.03)' }}>
            {headers.map(h => (
              <th key={h} style={{
                padding: '10px 16px', textAlign: 'left', fontSize: 12,
                fontWeight: 600, color: 'var(--text-tertiary)',
                borderBottom: '1px solid var(--border-subtle)',
                letterSpacing: 0.5,
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              {row.map((cell, j) => (
                <td key={j} style={{
                  padding: '12px 16px', fontSize: 14, color: j === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: j === 0 ? 600 : 400,
                }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ══════════ MAIN ══════════ */
export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('introduction');

  /* Track active section via scroll */
  useEffect(() => {
    const allIds = SECTIONS.flatMap(s => s.items.map(i => i.id));
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    allIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>

      {/* ── TOP NAV ── */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, height: 60,
        background: 'rgba(7,8,10,0.92)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex', alignItems: 'center', padding: '0 24px', gap: 20,
      }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
          <img src="/logo.png" alt="DEMM Logo" style={{ width: 28, height: 28, borderRadius: 7, display: 'block' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>DEMM</span>
        </a>

        <div style={{ width: 1, height: 20, background: 'var(--border-subtle)' }} />
        <span style={{ fontSize: 14, color: 'var(--text-tertiary)', fontWeight: 500 }}>Documentation</span>

        <div style={{ flex: 1 }} />

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <a href="/dashboard" style={{
            padding: '7px 16px', borderRadius: 8, textDecoration: 'none',
            fontSize: 13, fontWeight: 600, color: '#000',
            background: 'var(--gradient-solana)',
          }}>
            Launch App →
          </a>
        </div>
      </header>

      <div style={{ display: 'flex', paddingTop: 60 }}>

        {/* ── SIDEBAR ── */}
        <aside style={{
          width: 240, flexShrink: 0,
          position: 'fixed', top: 60, left: 0,
          height: 'calc(100vh - 60px)', overflowY: 'auto',
          padding: '24px 16px',
          borderRight: '1px solid var(--border-subtle)',
          background: 'var(--bg-secondary)',
        }}>
          {SECTIONS.map(section => (
            <div key={section.group} style={{ marginBottom: 28 }}>
              <div style={{
                fontSize: 10, fontWeight: 700, letterSpacing: 1.8, textTransform: 'uppercase',
                color: 'var(--text-tertiary)', marginBottom: 8, paddingLeft: 10,
              }}>
                {section.group}
              </div>
              {section.items.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '7px 10px', borderRadius: 7, border: 'none', cursor: 'pointer',
                    fontSize: 13, fontWeight: activeSection === item.id ? 600 : 400,
                    color: activeSection === item.id ? 'var(--accent-purple)' : 'var(--text-tertiary)',
                    background: activeSection === item.id ? 'rgba(153,69,255,0.1)' : 'transparent',
                    transition: 'all 0.15s', marginBottom: 2,
                    borderLeft: activeSection === item.id ? '2px solid var(--accent-purple)' : '2px solid transparent',
                  }}
                  onMouseEnter={e => { if (activeSection !== item.id) e.currentTarget.style.color = 'var(--text-secondary)'; }}
                  onMouseLeave={e => { if (activeSection !== item.id) e.currentTarget.style.color = 'var(--text-tertiary)'; }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </aside>

        {/* ── CONTENT ── */}
        <main style={{ marginLeft: 240, flex: 1, maxWidth: 760, padding: '40px 60px 120px' }}>

          {/* Header */}
          <div style={{ marginBottom: 48 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 16,
              padding: '5px 12px', borderRadius: 20,
              background: 'rgba(153,69,255,0.08)', border: '1px solid rgba(153,69,255,0.2)',
              fontSize: 12, fontWeight: 600, color: 'var(--accent-purple)',
            }}>
              v0.1 · Draft
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800,
              color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16,
            }}>
              Decentralized Market Maker<br />
              <GradientText>Protocol Documentation</GradientText>
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--text-secondary)', maxWidth: 580 }}>
              A complete reference for the Decentralized Market Maker prediction protocol — covering architecture, market mechanics, participant roles, economics, and integration paths.
            </p>
          </div>

          {/* ─── INTRODUCTION ─── */}
          <section id="introduction">
            <H2 id="introduction">Introduction</H2>
            <P>
              Decentralized Market Maker (DEMM) is a permissionless prediction market protocol built natively on Solana. It enables anyone to create, trade, and resolve markets around real-world events — from crypto prices and macroeconomic outcomes to politics, sports, culture, and science.
            </P>
            <P>
              Traditional prediction markets suffer from slow settlement, high fees, centralized control, and limited market selection. DEMM solves all four: Solana&apos;s sub-second finality enables near-instant settlement, network fees average $0.001, market creation is fully permissionless, and a social layer rewards quality forecasters and creators.
            </P>
            <Callout type="info">
              DEMM is currently in private development. This documentation describes the intended protocol design and is subject to change before mainnet launch.
            </Callout>

            <H3>Core Properties</H3>
            <ul style={{ paddingLeft: 20, marginBottom: 20 }}>
              <Li><strong style={{ color: 'var(--text-primary)' }}>Permissionless</strong> — any wallet can create a market, trade, or apply to be a resolver</Li>
              <Li><strong style={{ color: 'var(--text-primary)' }}>Transparent</strong> — all rules, positions, and resolutions are onchain and auditable</Li>
              <Li><strong style={{ color: 'var(--text-primary)' }}>Composable</strong> — markets and positions are represented as SPL tokens, integrable with any Solana DeFi protocol</Li>
              <Li><strong style={{ color: 'var(--text-primary)' }}>Credibility-aware</strong> — an onchain reputation system rewards accurate forecasters and honest resolvers</Li>
            </ul>
          </section>

          {/* ─── QUICKSTART ─── */}
          <section id="quickstart">
            <H2 id="quickstart">Quick Start</H2>
            <P>Get started trading on Decentralized Market Maker in three steps.</P>

            <H3>1. Install a Solana wallet</H3>
            <P>You need a Solana-compatible wallet. We recommend Phantom or Solflare.</P>
            <Code language="bash">{`# Install Phantom browser extension
# https://phantom.app

# Or Solflare
# https://solflare.com`}</Code>

            <H3>2. Fund your wallet</H3>
            <P>DEMM markets use USDC on Solana for trading. You will also need a small amount of SOL to cover network fees (~$0.001 per transaction).</P>
            <Callout type="success">
              During testnet: use the in-app faucet to receive free devnet USDC and SOL for testing.
            </Callout>

            <H3>3. Connect and trade</H3>
            <Code language="typescript">{`// Using the DEMM SDK (coming soon)
import { DEMMClient } from '@dem-protocol/sdk';

const client = new DEMMClient({ network: 'mainnet-beta' });

// Connect wallet
await client.connect(wallet);

// Browse markets
const markets = await client.getMarkets({ category: 'Crypto' });

// Buy YES shares on a market
const tx = await client.buyShares({
  marketId: 'btc-150k-dec-2026',
  outcome: 'YES',
  amount: 10, // USDC
});`}</Code>
          </section>

          {/* ─── HOW IT WORKS ─── */}
          <section id="how-it-works">
            <H2 id="how-it-works">How It Works</H2>
            <P>
              Every market on DEMM is a binary outcome question. Participants buy YES or NO shares representing their belief about the outcome. Share prices reflect collective probability estimates — a YES price of 67¢ means the market believes there is a 67% chance the event occurs.
            </P>
            <P>
              When a market resolves, holders of the correct outcome receive $1.00 per share. Holders of the incorrect outcome receive $0.00. This creates a direct financial incentive for accurate prediction.
            </P>

            <H3>Market Lifecycle</H3>
            <Table
              headers={['Phase', 'Description', 'Duration']}
              rows={[
                ['Creation', 'Creator defines question, resolution criteria, and resolution source', 'Instant'],
                ['Trading', 'Open to all — buy/sell YES and NO shares freely', 'Until deadline'],
                ['Pending', 'Market closed to new trades, awaiting resolution', '0–48 hours'],
                ['Resolution', 'Resolver submits outcome onchain based on defined criteria', 'Up to 72 hours'],
                ['Settlement', 'Winning shares redeemable for $1.00 USDC each', 'Instant'],
                ['Dispute', 'Any participant can challenge a resolution within the window', '48 hours'],
              ]}
            />
          </section>

          {/* ─── ARCHITECTURE ─── */}
          <section id="architecture">
            <H2 id="architecture">Architecture</H2>
            <P>
              DEMM is built as a set of composable Solana programs. Each market is an independent program account — isolated state, independent liquidity, and standalone resolution logic.
            </P>

            <H3>Program Accounts</H3>
            <Code language="rust">{`// Market account structure (simplified)
pub struct Market {
    pub id: Pubkey,
    pub creator: Pubkey,
    pub question: String,           // max 256 chars
    pub resolution_source: String,  // URL or oracle address
    pub deadline: i64,              // Unix timestamp
    pub yes_supply: u64,            // Total YES shares minted
    pub no_supply: u64,             // Total NO shares minted
    pub yes_reserve: u64,           // USDC in YES pool
    pub no_reserve: u64,            // USDC in NO pool
    pub status: MarketStatus,       // Open | Pending | Resolved | Disputed
    pub outcome: Option<Outcome>,   // None | Yes | No | Invalid
    pub resolver: Pubkey,
    pub reputation_stake: u64,      // Resolver's staked reputation
}`}</Code>

            <H3>Program IDs</H3>
            <Callout type="warning">
              Program IDs will be published upon mainnet deployment. Devnet addresses are available to approved testers.
            </Callout>

            <H3>Solana Integration</H3>
            <ul style={{ paddingLeft: 20, marginBottom: 20 }}>
              <Li>Markets settle in <strong style={{ color: 'var(--text-primary)' }}>USDC (SPL Token)</strong> — no wrapped assets or bridges required</Li>
              <Li>YES and NO shares are standard <strong style={{ color: 'var(--text-primary)' }}>SPL tokens</strong> — tradeable on any Solana DEX</Li>
              <Li>Resolution uses <strong style={{ color: 'var(--text-primary)' }}>Pyth Network oracles</strong> for price-based markets and a decentralized resolver network for event-based markets</Li>
              <Li>All instructions are <strong style={{ color: 'var(--text-primary)' }}>versioned transactions</strong> with address lookup tables for low compute costs</Li>
            </ul>
          </section>

          {/* ─── MARKET CREATION ─── */}
          <section id="market-creation">
            <H2 id="market-creation">Market Creation</H2>
            <P>
              Any wallet with a minimum reputation score (or a creation bond) can propose a new market. The creator defines the question, resolution criteria, deadline, and resolution source.
            </P>

            <H3>Requirements</H3>
            <Table
              headers={['Parameter', 'Requirement']}
              rows={[
                ['Question', 'Unambiguous binary outcome, max 256 characters'],
                ['Resolution criteria', 'Specific, measurable, and tied to a verifiable source'],
                ['Deadline', 'Minimum 1 hour from creation, maximum 2 years'],
                ['Resolution source', 'Oracle address, public URL, or governance vote'],
                ['Creation bond', '10 USDC (returned on valid resolution, burned on invalid)'],
              ]}
            />

            <H3>Creator SDK</H3>
            <Code language="typescript">{`const market = await client.createMarket({
  question: 'Will BTC exceed $150,000 before Dec 31, 2026?',
  resolutionCriteria: 'BTC/USD closing price on Coinbase on Dec 31 2026',
  resolutionSource: 'pyth:BTC/USD',
  deadline: new Date('2026-12-31'),
  category: 'Crypto',
  tags: ['bitcoin', 'price', 'crypto'],
});

console.log('Market created:', market.id);`}</Code>
          </section>

          {/* ─── LIQUIDITY ─── */}
          <section id="liquidity">
            <H2 id="liquidity">Liquidity Model</H2>
            <P>
              DEMM uses a <strong style={{ color: 'var(--text-primary)' }}>hybrid AMM + orderbook</strong> model. A constant-product AMM provides baseline liquidity and ensures markets are always tradeable, while a central limit orderbook allows sophisticated traders to place limit orders and tighten spreads.
            </P>

            <H3>AMM Pricing</H3>
            <P>
              The AMM uses a modified CPMM where YES and NO reserves multiply to a constant. Price is determined by the ratio of reserves:
            </P>
            <Code language="text">{`YES_price = NO_reserve / (YES_reserve + NO_reserve)
NO_price  = YES_reserve / (YES_reserve + NO_reserve)

// Prices always sum to 1.00 (ignoring fees)
YES_price + NO_price = 1.00`}</Code>

            <H3>Orderbook Layer</H3>
            <P>
              Limit orders are matched against the AMM or other limit orders. The orderbook is fully onchain using the OpenBook v2 program. Liquidity providers earn a share of trading fees proportional to their contribution.
            </P>
          </section>

          {/* ─── RESOLUTION ─── */}
          <section id="resolution">
            <H2 id="resolution">Resolution & Disputes</H2>
            <P>
              Market resolution is the most critical — and most trust-sensitive — part of any prediction market. DEMM handles it through a layered system of oracle data, staked resolvers, and community disputes.
            </P>

            <H3>Resolution Layers</H3>
            <Table
              headers={['Layer', 'Used For', 'Trust Model']}
              rows={[
                ['Pyth Oracle', 'Price-based markets (BTC > $X, ETH price, etc.)', 'Trustless — onchain data feed'],
                ['Staked Resolver', 'Event markets with public sources (elections, sports)', 'Staked — slashed on wrong resolution'],
                ['Governance Vote', 'Ambiguous or disputed markets', 'Decentralized — token-weighted vote'],
              ]}
            />

            <H3>Dispute Process</H3>
            <ul style={{ paddingLeft: 20, marginBottom: 20 }}>
              <Li>Any participant can challenge a resolution within <strong style={{ color: 'var(--text-primary)' }}>48 hours</strong> by posting a dispute bond (50 USDC)</Li>
              <Li>Disputed markets enter a <strong style={{ color: 'var(--text-primary)' }}>community review period</strong> where DEMM token holders vote on the correct outcome</Li>
              <Li>If the dispute is upheld, the resolver is <strong style={{ color: 'var(--text-primary)' }}>slashed</strong> and the disputer receives the bond + a reward from the slash</Li>
              <Li>If the dispute is rejected, the disputer <strong style={{ color: 'var(--text-primary)' }}>loses their bond</strong> to the resolver</Li>
            </ul>
            <Callout type="warning">
              Markets resolved as "Invalid" (due to ambiguous criteria or unforeseen events) return all USDC to traders at their average entry price, minus network fees.
            </Callout>
          </section>

          {/* ─── TRADERS ─── */}
          <section id="traders">
            <H2 id="traders">Traders</H2>
            <P>
              Anyone with a Solana wallet and USDC can trade on DEMM. There are no KYC requirements, no minimum trade size, and no geographic restrictions imposed at the protocol level.
            </P>

            <H3>Trading Actions</H3>
            <Table
              headers={['Action', 'Description']}
              rows={[
                ['Buy YES', 'Purchase shares representing the outcome occurring'],
                ['Buy NO', 'Purchase shares representing the outcome not occurring'],
                ['Sell', 'Exit a position before the market deadline at current market price'],
                ['Redeem', 'After resolution, claim $1.00 USDC per winning share'],
              ]}
            />
          </section>

          {/* ─── CREATORS ─── */}
          <section id="creators">
            <H2 id="creators">Market Creators</H2>
            <P>
              Market creators define the questions that drive the protocol. A creator&apos;s reputation is built by the quality, engagement, and accurate resolution of their markets.
            </P>
            <P>
              Creators earn a <strong style={{ color: 'var(--text-primary)' }}>0.25% fee</strong> on all trades in their markets. High-engagement creators with strong reputation scores are surfaced prominently in the discovery feed and earn additional protocol incentives.
            </P>
          </section>

          {/* ─── RESOLVERS ─── */}
          <section id="resolvers">
            <H2 id="resolvers">Resolvers</H2>
            <P>
              Resolvers are staked participants who commit to resolve specific markets correctly. They must stake a minimum of <strong style={{ color: 'var(--text-primary)' }}>100 USDC</strong> worth of DEMM tokens per market they resolve, which is at risk of slashing for incorrect resolution.
            </P>
            <Callout type="info">
              The resolver network is invite-only during the initial launch phase. Open resolver applications will begin in Q3 2026.
            </Callout>
          </section>

          {/* ─── REPUTATION ─── */}
          <section id="reputation">
            <H2 id="reputation">Reputation System</H2>
            <P>
              Every wallet on DEMM has an onchain reputation score — a single portable number that reflects their track record as a trader, creator, and resolver. Reputation is stored directly on Solana and visible to all.
            </P>

            <H3>Score Components</H3>
            <Table
              headers={['Component', 'Weight', 'How Earned']}
              rows={[
                ['Forecast accuracy', '50%', 'Percentage of correct predictions, volume-weighted'],
                ['Market quality', '25%', 'Volume and engagement on created markets'],
                ['Resolution honesty', '15%', 'Dispute rate and successful resolutions'],
                ['Protocol participation', '10%', 'Governance votes, liquidity provision'],
              ]}
            />
          </section>

          {/* ─── FEES ─── */}
          <section id="fees">
            <H2 id="fees">Fee Structure</H2>
            <Table
              headers={['Fee Type', 'Rate', 'Recipient']}
              rows={[
                ['Protocol fee', '1.00%', 'DEMM treasury / token stakers'],
                ['Creator fee', '0.25%', 'Market creator'],
                ['LP fee', '0.25%', 'Liquidity providers'],
                ['Network fee', '~$0.001', 'Solana validators'],
                ['Total per trade', '~1.50%', '—'],
                ['Creation bond', '10 USDC', 'Returned on valid resolution'],
              ]}
            />
            <Callout type="success">
              Wallets with a reputation score above 5,000 receive a 20% discount on protocol fees.
            </Callout>
          </section>

          {/* ─── TOKENOMICS ─── */}
          <section id="tokenomics">
            <H2 id="tokenomics">Tokenomics</H2>
            <P>
              The DEMM token powers protocol governance, resolver staking, and fee distribution. Token details have not been finalized. The following represents current design thinking and is subject to change.
            </P>
            <Callout type="warning">
              No DEMM token exists yet. Any token claiming to be DEMM before our official announcement is fraudulent.
            </Callout>

            <H3>Planned Utility</H3>
            <ul style={{ paddingLeft: 20, marginBottom: 20 }}>
              <Li>Governance — vote on protocol parameters, fee rates, resolver admission</Li>
              <Li>Staking — resolvers stake DEMM as collateral; stakers earn a share of protocol fees</Li>
              <Li>Fee discounts — staked DEMM holders receive reduced trading fees</Li>
              <Li>Reputation boost — DEMM staking contributes to reputation score</Li>
            </ul>
          </section>

          {/* ─── INCENTIVES ─── */}
          <section id="incentives">
            <H2 id="incentives">Incentive Design</H2>
            <P>
              DEMM&apos;s incentive structure is designed to reward accuracy, quality, and honest participation — not just volume.
            </P>
            <Table
              headers={['Participant', 'Incentive']}
              rows={[
                ['Accurate traders', 'Profits from correct predictions + reputation score growth'],
                ['Market creators', '0.25% of all trades in their markets + reputation'],
                ['Honest resolvers', 'Resolution fee + stake returned + reputation growth'],
                ['Liquidity providers', '0.25% of trades in their pool + LP token rewards'],
                ['Early community members', 'Priority access + potential protocol incentive allocation'],
              ]}
            />
          </section>

          {/* ─── SECURITY ─── */}
          <section id="security">
            <H2 id="security">Security Model</H2>
            <P>
              DEMM is built with security as a first-class concern. The protocol is designed with defense-in-depth: each component is independently verified and isolated.
            </P>

            <H3>Program Security</H3>
            <ul style={{ paddingLeft: 20, marginBottom: 20 }}>
              <Li>All programs use <strong style={{ color: 'var(--text-primary)' }}>Anchor framework</strong> with strict account validation</Li>
              <Li>Integer arithmetic uses checked operations to prevent overflow</Li>
              <Li>Markets are isolated accounts — a bug in one market cannot affect others</Li>
              <Li>Admin upgrade authority will be transferred to governance before mainnet</Li>
            </ul>

            <H3>Economic Security</H3>
            <ul style={{ paddingLeft: 20, marginBottom: 20 }}>
              <Li>Resolver staking creates a direct financial penalty for incorrect resolution</Li>
              <Li>Dispute bonds prevent spam disputes</Li>
              <Li>Oracle price feeds use Pyth&apos;s confidence intervals — markets pause if confidence is insufficient</Li>
            </ul>
          </section>

          {/* ─── AUDITS ─── */}
          <section id="audits">
            <H2 id="audits">Audits</H2>
            <Callout type="info">
              Security audits are scheduled to begin in Q2 2026 ahead of mainnet launch. Audit reports will be published in full upon completion.
            </Callout>
            <P>
              DEMM will undergo multiple independent security audits before mainnet deployment. Planned audit scope includes all core programs (market factory, AMM, orderbook, resolver registry) and the oracle integration layer.
            </P>
          </section>

          {/* ─── SDK ─── */}
          <section id="sdk">
            <H2 id="sdk">SDK Reference</H2>
            <P>The DEMM TypeScript SDK provides a high-level interface for all protocol interactions.</P>
            <Callout type="warning">
              The SDK is in active development and not yet publicly released. API signatures may change before the stable release.
            </Callout>

            <H3>Installation</H3>
            <Code language="bash">{`npm install @dem-protocol/sdk
# or
yarn add @dem-protocol/sdk`}</Code>

            <H3>Client Initialization</H3>
            <Code language="typescript">{`import { DEMMClient } from '@dem-protocol/sdk';
import { Connection, PublicKey } from '@solana/web3.js';

const connection = new Connection('https://api.mainnet-beta.solana.com');

const client = new DEMMClient({
  connection,
  wallet,          // AnchorWallet compatible
  network: 'mainnet-beta',  // or 'devnet'
});`}</Code>

            <H3>Fetching Markets</H3>
            <Code language="typescript">{`// Get all open markets
const markets = await client.getMarkets();

// Filter by category
const cryptoMarkets = await client.getMarkets({
  category: 'Crypto',
  status: 'Open',
  sortBy: 'volume',
});

// Get a specific market
const market = await client.getMarket('btc-150k-dec-2026');
console.log(market.yesPrice);  // e.g. 0.67`}</Code>

            <H3>Trading</H3>
            <Code language="typescript">{`// Buy YES shares
const buyTx = await client.buyShares({
  marketId: market.id,
  outcome: 'YES',
  amount: 50,      // USDC
  slippage: 0.02,  // 2% max slippage
});

// Sell position
const sellTx = await client.sellShares({
  marketId: market.id,
  outcome: 'YES',
  shares: 100,
});

// Redeem after resolution
const redeemTx = await client.redeem({ marketId: market.id });`}</Code>
          </section>

          {/* ─── API ─── */}
          <section id="api">
            <H2 id="api">API Endpoints</H2>
            <P>DEMM exposes a REST API for read-only data access. Write operations must go through on-chain transactions.</P>

            <H3>Base URL</H3>
            <Code language="text">{`https://api.dem.markets/v1`}</Code>

            <H3>Endpoints</H3>
            <Table
              headers={['Method', 'Endpoint', 'Description']}
              rows={[
                ['GET', '/markets', 'List all markets with filters'],
                ['GET', '/markets/:id', 'Get single market detail'],
                ['GET', '/markets/:id/trades', 'Trade history for a market'],
                ['GET', '/markets/:id/orderbook', 'Current orderbook state'],
                ['GET', '/users/:wallet', 'Wallet profile and reputation'],
                ['GET', '/users/:wallet/positions', 'Open and closed positions'],
                ['GET', '/leaderboard', 'Top forecasters by reputation score'],
                ['GET', '/categories', 'Available market categories'],
              ]}
            />

            <H3>Example Response</H3>
            <Code language="json">{`// GET /markets/btc-150k-dec-2026
{
  "id": "btc-150k-dec-2026",
  "question": "Will BTC exceed $150,000 before Dec 31, 2026?",
  "category": "Crypto",
  "status": "Open",
  "yesPrice": 0.67,
  "noPrice": 0.33,
  "volume": 2400000,
  "liquidity": 890000,
  "deadline": "2026-12-31T23:59:59Z",
  "resolutionSource": "pyth:BTC/USD",
  "creator": "8xzT...k9mP",
  "createdAt": "2026-01-15T10:00:00Z"
}`}</Code>
          </section>

          {/* ─── ROADMAP ─── */}
          <section id="roadmap">
            <H2 id="roadmap">Roadmap</H2>
            <Table
              headers={['Phase', 'Timeline', 'Milestones']}
              rows={[
                ['Alpha', 'Q1 2026', 'Core protocol development, internal testing, devnet deployment'],
                ['Beta', 'Q2 2026', 'Security audits, closed beta with invited traders, SDK alpha release'],
                ['Launch', 'Q3 2026', 'Mainnet deployment, public trading, creator program opens'],
                ['Growth', 'Q4 2026', 'Token launch, governance, resolver network expansion, mobile app'],
                ['Scale', '2027', 'Cross-chain bridging, institutional API, sub-markets, prediction feeds'],
              ]}
            />
            <Callout type="info">
              Launch App at <a href="/dashboard" style={{ color: 'var(--accent-purple)' }}>dem.markets/dashboard</a> and follow our channels for the latest updates.
            </Callout>
          </section>

        </main>
      </div>
    </div>
  );
}
