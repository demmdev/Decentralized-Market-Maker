'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '0 24px',
          transition: 'all 0.3s',
          background: scrolled ? 'rgba(7,8,10,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: scrolled
            ? '1px solid var(--border-subtle)'
            : '1px solid transparent',
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 64,
          }}
        >
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: 'var(--gradient-solana)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 11.5L5.5 8L8 10.5L14 4.5" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10 4.5H14V8.5" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 17,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
              }}
            >
              Decentralized Market
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="header-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            {['How It Works', 'Markets', 'FAQ'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/ /g, '-')}`}
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--text-primary)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--text-secondary)')}
              >
                {l}
              </a>
            ))}
            <Button variant="secondary" style={{ padding: '8px 20px', fontSize: 13 }}>
              Whitepaper
            </Button>
            <Button
              style={{ padding: '8px 20px', fontSize: 13 }}
              onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Join Waitlist
            </Button>
          </nav>

          {/* Mobile Burger */}
          <button
            className="header-mobile-burger"
            onClick={() => setMobileMenu(!mobileMenu)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 8,
              zIndex: 110,
            }}
          >
            <div
              style={{
                width: 20,
                height: 2,
                background: 'var(--text-primary)',
                marginBottom: 5,
                borderRadius: 1,
                transition: 'all 0.3s',
                transform: mobileMenu ? 'rotate(45deg) translate(2.5px, 2.5px)' : 'none',
              }}
            />
            <div
              style={{
                width: 20,
                height: 2,
                background: 'var(--text-primary)',
                marginBottom: 5,
                borderRadius: 1,
                opacity: mobileMenu ? 0 : 1,
                transition: 'all 0.3s',
              }}
            />
            <div
              style={{
                width: 20,
                height: 2,
                background: 'var(--text-primary)',
                borderRadius: 1,
                transition: 'all 0.3s',
                transform: mobileMenu ? 'rotate(-45deg) translate(2.5px, -2.5px)' : 'none',
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenu && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99,
            background: 'rgba(7,8,10,0.95)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          {['How It Works', 'Markets', 'FAQ'].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, '-')}`}
              onClick={() => setMobileMenu(false)}
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontFamily: 'var(--font-display)',
              }}
            >
              {l}
            </a>
          ))}
          <Button
            style={{ marginTop: 12 }}
            onClick={() => {
              setMobileMenu(false);
              document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Join Waitlist
          </Button>
        </div>
      )}
    </>
  );
}
