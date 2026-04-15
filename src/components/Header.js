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
            <img
              src="/logo.png"
              alt="DEMM Logo"
              style={{ width: 32, height: 32, borderRadius: 8, display: 'block' }}
            />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 17,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
              }}
            >
              Decentralized Market Maker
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
            <a
              href="https://x.com/demmfun"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 34,
                height: 34,
                borderRadius: 8,
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.borderColor = 'var(--text-secondary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
              title="Follow us on X"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.745l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <Button variant="secondary" href="/docs" style={{ padding: '8px 20px', fontSize: 13 }}>
              Documentation
            </Button>
            <Button href="/dashboard" style={{ padding: '8px 20px', fontSize: 13 }}>
              Dashboard →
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
          <Button href="/dashboard" style={{ marginTop: 12 }}>
            Dashboard →
          </Button>
        </div>
      )}
    </>
  );
}
