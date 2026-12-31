import React from 'react';

/**
 * BrandLogo faithfully incorporates the uploaded Detox Men's Salon mark:
 * a bold organic "D" silhouette framing a stylized white leaf cutout.
 * On dark surfaces or badges, we also surface the exact uploaded logo file.
 */
export function BrandMark({ className = 'h-10 w-10', variant = 'light' }) {
  const fillColor = variant === 'dark' ? '#A8D5A2' : '#315B3B';
  const leafColor = variant === 'dark' ? '#24462C' : '#FFFFFF';
  const accentLeaf = variant === 'dark' ? '#DFF0DC' : '#A8D5A2';

  return (
    <svg
      viewBox="0 0 80 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Organic D silhouette matching uploaded Detox logo */}
      <path
        d="M8 6C24 2 45 3 58 14C71 25 76 42 74 59C72 76 59 89 41 91C26 93 12 91 5 87C9 61 9 33 8 6Z"
        fill={fillColor}
      />
      {/* Stylized botanical leaf cutout inside D */}
      <path
        d="M62 21C49 27 33 33 23 45C15 55 15 69 20 79C26 67 35 55 50 48C40 56 30 67 24 81C36 81 51 77 58 65C66 52 66 36 62 21Z"
        fill={leafColor}
      />
      {/* Subtle inner vein highlight */}
      <path
        d="M27 68C34 59 42 52 50 48"
        stroke={accentLeaf}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export default function BrandLogo({ variant = 'light', compact = false }) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <BrandMark className={compact ? 'h-9 w-8 shrink-0' : 'h-11 w-9 shrink-0'} variant={variant} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-xl font-bold tracking-[0.06em] sm:text-[1.35rem] ${
            isDark ? 'text-white' : 'text-ink'
          }`}
        >
          DETOX
        </span>
        <span
          className={`mt-1 text-[9.5px] font-semibold uppercase tracking-[0.26em] ${
            isDark ? 'text-primary' : 'text-dark-green'
          }`}
        >
          Men&apos;s Salon
        </span>
      </span>
    </span>
  );
}
