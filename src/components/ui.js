'use client';

import Link from 'next/link';

export function GradientText({ children, className = '' }) {
  return (
    <span
      className={className}
      style={{
        background: 'var(--gradient-solana)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}
    >
      {children}
    </span>
  );
}

export function Badge({ children }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 14px',
        borderRadius: 100,
        border: '1px solid var(--border-accent)',
        background: 'rgba(153,69,255,0.06)',
        fontSize: 13,
        fontWeight: 500,
        color: 'var(--text-secondary)',
        letterSpacing: 0.3,
        fontFamily: 'var(--font-body)',
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'var(--accent-green)',
          animation: 'pulse 2s infinite',
        }}
      />
      {children}
    </span>
  );
}

export function Button({ children, variant = 'primary', onClick, href, style = {}, className = '' }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: variant === 'primary' ? '14px 32px' : '14px 28px',
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
    letterSpacing: 0.2,
    border: 'none',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
  };

  const variants = {
    primary: {
      background: 'var(--gradient-solana)',
      color: '#000',
      boxShadow: '0 0 30px rgba(153,69,255,0.25), 0 0 60px rgba(20,241,149,0.1)',
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-accent)',
    },
    ghost: {
      background: 'rgba(255,255,255,0.04)',
      color: 'var(--text-secondary)',
      border: '1px solid var(--border-subtle)',
    },
  };

  const sharedProps = {
    className,
    style: { ...base, ...variants[variant], ...style },
    onMouseEnter: (e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = variant === 'primary'
        ? '0 0 40px rgba(153,69,255,0.35), 0 0 80px rgba(20,241,149,0.15)'
        : '0 4px 20px rgba(0,0,0,0.3)';
    },
    onMouseLeave: (e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = variants[variant].boxShadow || 'none';
    },
  };

  if (href) {
    return (
      <Link href={href} {...sharedProps}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} {...sharedProps}>
      {children}
    </button>
  );
}

export function SectionLabel({ children }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: 2,
        textTransform: 'uppercase',
        color: 'var(--accent-purple)',
        fontFamily: 'var(--font-body)',
      }}
    >
      <span style={{ width: 20, height: 1, background: 'var(--accent-purple)' }} />
      {children}
    </div>
  );
}

export function SectionTitle({ children, style = {} }) {
  return (
    <h2
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(28px, 4vw, 48px)',
        fontWeight: 700,
        lineHeight: 1.15,
        color: 'var(--text-primary)',
        letterSpacing: '-0.02em',
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

export function SectionSub({ children, style = {} }) {
  return (
    <p
      style={{
        fontSize: 'clamp(15px, 1.8vw, 18px)',
        lineHeight: 1.7,
        color: 'var(--text-secondary)',
        maxWidth: 600,
        ...style,
      }}
    >
      {children}
    </p>
  );
}
