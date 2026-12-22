import React from 'react';
import { BRAND } from '../data/content';

/**
 * Poster-matched SVG emblem:
 * Rising golden solar sun behind an angled blue photovoltaic grid.
 */
export function BrandLogo({ onLight = false, lang = 'en', compact = false }) {
  return (
    <span className={`brand-logo ${onLight ? 'on-light' : ''}`}>
      <svg
        className="brand-logo-mark"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="se-sun" x1="18" y1="12" x2="46" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFE169" />
            <stop offset="1" stopColor="#FFC20E" />
          </linearGradient>
          <linearGradient id="se-panel" x1="16" y1="30" x2="50" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2EA7E0" />
            <stop offset="0.55" stopColor="#1464C2" />
            <stop offset="1" stopColor="#0B3B7D" />
          </linearGradient>
        </defs>
        {/* Sun halo & rays */}
        <path
          d="M32 6v6M15.5 12.8l4.2 4.2M48.5 12.8l-4.2 4.2M8 29h6M50 29h6M22 8.5l2.5 5M42 8.5l-2.5 5"
          stroke="#FFC20E"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path d="M16 32a16 16 0 0 1 32 0Z" fill="url(#se-sun)" />
        {/* Angled solar panel matching poster */}
        <polygon
          points="10,54 20,28 54,28 44,54"
          fill="url(#se-panel)"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="31.5" y1="28" x2="21.5" y2="54" stroke="#E1F4FF" strokeWidth="1.9" />
        <line x1="42.5" y1="28" x2="32.5" y2="54" stroke="#E1F4FF" strokeWidth="1.9" />
        <line x1="15.8" y1="38" x2="49.8" y2="38" stroke="#E1F4FF" strokeWidth="1.9" />
        <line x1="12.5" y1="46.5" x2="46.5" y2="46.5" stroke="#E1F4FF" strokeWidth="1.9" />
      </svg>

      <span className="brand-logo-text">
        <span className="brand-logo-title">
          <span className="word-solar">SOLAR</span>
          <span className="word-expert">EXPERT</span>
        </span>
        {!compact && (
          <span className="brand-logo-tagline">
            {lang === 'hi' ? BRAND.taglineHi : BRAND.taglineEn}
          </span>
        )}
      </span>
    </span>
  );
}
