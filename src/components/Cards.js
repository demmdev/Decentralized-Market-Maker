'use client';

import { useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { GradientText } from './ui';

// ─── Feature Card ───
export function FeatureCard({ icon, title, desc, delay = 0 }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '28px 28px 32px',
        borderRadius: 16,
        border: `1px solid ${hovered ? 'rgba(153,69,255,0.28)' : 'rgba(255,255,255,0.06)'}`,
        background: hovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        transition: 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: inView ? 1 : 0,
        transform: inView ? (hovered ? 'translateY(-4px)' : 'translateY(0)') : 'translateY(20px)',
        transitionDelay: inView ? '0ms' : `${delay}ms`,
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: hovered
          ? '0 20px 60px rgba(0,0,0,0.5), 0 0 80px rgba(153,69,255,0.07)'
          : '0 1px 4px rgba(0,0,0,0.3)',
      }}
    >
      {/* Top gradient shimmer */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: 1,
          background: hovered
            ? 'linear-gradient(90deg, transparent 0%, rgba(153,69,255,0.85) 35%, rgba(20,241,149,0.55) 65%, transparent 100%)'
            : 'rgba(255,255,255,0.05)',
          transition: 'all 0.45s ease',
        }}
      />

      {/* Ambient corner glow */}
      <div
        style={{
          position: 'absolute',
          top: -40, left: -40,
          width: 140, height: 140,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(153,69,255,0.1) 0%, transparent 70%)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.5s ease',
          pointerEvents: 'none',
        }}
      />

      {/* Icon container */}
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 13,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: hovered
            ? 'linear-gradient(135deg, rgba(153,69,255,0.22) 0%, rgba(20,241,149,0.1) 100%)'
            : 'linear-gradient(135deg, rgba(153,69,255,0.1) 0%, rgba(20,241,149,0.05) 100%)',
          border: `1px solid ${hovered ? 'rgba(153,69,255,0.35)' : 'rgba(153,69,255,0.18)'}`,
          marginBottom: 20,
          transition: 'all 0.4s ease',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 16,
          fontWeight: 700,
          marginBottom: 10,
          color: 'var(--text-primary)',
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: 13.5,
          lineHeight: 1.72,
          color: hovered ? 'var(--text-secondary)' : 'var(--text-tertiary)',
          transition: 'color 0.3s ease',
        }}
      >
        {desc}
      </p>
    </div>
  );
}

// ─── Step Card ───
export function StepCard({ num, title, desc, delay }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        textAlign: 'center',
        flex: 1,
        minWidth: 200,
        padding: 24,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
        transition: 'all 0.5s ease',
        transitionDelay: `${delay}ms`,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          margin: '0 auto 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--gradient-solana)',
          fontSize: 22,
          fontWeight: 800,
          color: '#000',
          fontFamily: 'var(--font-display)',
        }}
      >
        {num}
      </div>
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 17,
          fontWeight: 600,
          marginBottom: 8,
          color: 'var(--text-primary)',
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 14,
          lineHeight: 1.6,
          color: 'var(--text-secondary)',
          maxWidth: 240,
          margin: '0 auto',
        }}
      >
        {desc}
      </p>
    </div>
  );
}

// ─── Category Card ───
export function CategoryCard({ name, icon, sample, prob, delay }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        padding: 22,
        borderRadius: 14,
        border: '1px solid var(--border-subtle)',
        background: 'var(--bg-card)',
        transition: 'all 0.4s ease',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(16px)',
        transitionDelay: `${delay}ms`,
        cursor: 'pointer',
        minWidth: 260,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(153,69,255,0.2)';
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-subtle)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: 15,
            color: 'var(--text-primary)',
          }}
        >
          {name}
        </span>
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 12 }}>
        {sample}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Leading probability</span>
        <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-green)' }}>{prob}%</span>
      </div>
      <div
        style={{
          marginTop: 8,
          height: 4,
          borderRadius: 2,
          background: 'rgba(255,255,255,0.04)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${prob}%`,
            height: '100%',
            borderRadius: 2,
            background: 'var(--gradient-solana)',
            transition: 'width 1s ease',
          }}
        />
      </div>
    </div>
  );
}

// ─── Comparison Row ───
export function CompRow({ label, us, them }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 16,
        padding: '14px 0',
        borderBottom: '1px solid var(--border-subtle)',
        alignItems: 'center',
      }}
    >
      <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{label}</span>
      <span
        style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent-green)', textAlign: 'center' }}
      >
        {us}
      </span>
      <span style={{ fontSize: 14, color: 'var(--text-tertiary)', textAlign: 'center' }}>{them}</span>
    </div>
  );
}

// ─── FAQ Item ───
export function FAQItem({ q, a, delay }) {
  const [open, setOpen] = useState(false);
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        borderBottom: '1px solid var(--border-subtle)',
        overflow: 'hidden',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(12px)',
        transition: 'all 0.4s ease',
        transitionDelay: `${delay}ms`,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 16,
            fontWeight: 600,
            color: 'var(--text-primary)',
            paddingRight: 16,
          }}
        >
          {q}
        </span>
        <span
          style={{
            fontSize: 22,
            color: 'var(--text-tertiary)',
            transition: 'transform 0.3s',
            transform: open ? 'rotate(45deg)' : 'rotate(0)',
            flexShrink: 0,
          }}
        >
          +
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? 300 : 0,
          transition: 'max-height 0.4s ease, opacity 0.3s',
          opacity: open ? 1 : 0,
          overflow: 'hidden',
        }}
      >
        <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)', paddingBottom: 20 }}>
          {a}
        </p>
      </div>
    </div>
  );
}

// ─── Reputation Card ───
export function ReputationCard({ rank, name, score, win, icon, delay }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '16px 20px',
        borderRadius: 12,
        border: '1px solid var(--border-subtle)',
        background: 'var(--bg-card)',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateX(0)' : 'translateX(-16px)',
        transition: 'all 0.4s ease',
        transitionDelay: `${delay}ms`,
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 18,
          fontWeight: 800,
          color: rank <= 3 ? 'var(--accent-purple)' : 'var(--text-tertiary)',
          width: 28,
        }}
      >
        #{rank}
      </span>
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: 'var(--gradient-solana)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Win rate: {win}%</div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>
          <GradientText>{score}</GradientText>
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>Rep Score</div>
      </div>
    </div>
  );
}
