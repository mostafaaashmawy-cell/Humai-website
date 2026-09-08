'use client';

import React from 'react';
import Link from 'next/link';

interface HumAiLogoProps {
  variant?: 'light' | 'dark' | 'auto';
  className?: string;
  href?: string;
  showTagline?: boolean;
}

/**
 * Official HumAi Brand Logo Component
 * Strict preservation of emblem mark proportions, HUMΛI wordmark, and emerald dot.
 * Core Colors: Navy #1F2937 | Green #10B981 | Dark background white fill #FFFFFF
 */
export function HumAiLogo({
  variant = 'dark',
  className = 'h-9 w-auto',
  href,
  showTagline = true,
}: HumAiLogoProps) {
  const isWhite = variant === 'dark';
  const navyOrWhite = isWhite ? '#FFFFFF' : '#1F2937';
  const taglineColor = isWhite ? '#9CA3AF' : '#6B7280';

  const logoSvg = (
    <svg
      viewBox="0 0 200 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="HumAi - HR Automation • Blueprints • AI"
    >
      {/* Emblem Mark */}
      <g transform="translate(0, 3) scale(0.78)">
        <circle cx="14" cy="10" r="5.5" fill={navyOrWhite} />
        <rect x="9" y="19" width="10" height="28" rx="5" fill={navyOrWhite} />
        <circle cx="46" cy="10" r="5.5" fill="#10B981" />
        <rect x="41" y="19" width="10" height="28" rx="5" fill="#10B981" />
        <path d="M 18 29 C 23 37, 37 37, 42 29 C 40 37, 20 37, 18 29 Z" fill="#10B981" />
        <path d="M 17 29.5 Q 30 40.5 43 29.5" stroke="#10B981" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>

      {/* Wordmark: HUMΛI */}
      <text
        x="58"
        y="32"
        fontFamily="system-ui, -apple-system, 'Inter', 'Segoe UI', sans-serif"
        fontSize="24"
        fontWeight="900"
        fill={navyOrWhite}
        letterSpacing="0.04em"
      >
        HUM<tspan fontFamily="sans-serif">Λ</tspan>I
      </text>

      {/* Dot on the I */}
      <circle cx="145.5" cy="16" r="3" fill="#10B981" />

      {/* Subtitle / Tagline */}
      {showTagline && (
        <text
          x="59"
          y="44"
          fontFamily="system-ui, -apple-system, 'Inter', 'Segoe UI', sans-serif"
          fontSize="7.5"
          fontWeight="700"
          fill={taglineColor}
          letterSpacing="0.12em"
        >
          HR AUTOMATION • BLUEPRINTS • AI
        </text>
      )}
    </svg>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center group transition-opacity hover:opacity-95">
        {logoSvg}
      </Link>
    );
  }

  return logoSvg;
}

export default HumAiLogo;
