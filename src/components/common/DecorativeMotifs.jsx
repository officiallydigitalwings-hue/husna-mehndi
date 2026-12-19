import React from 'react';

/**
 * Elegant Indian Henna Inspired SVG Motifs
 * Subtle, restrained, high-craft ornaments in muted gold (#B69A65)
 */

export const HennaCrest = ({ className = "w-10 h-10 text-[#B69A65]" }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
    <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
    <path
      d="M50 14 C44 26 36 34 36 50 C36 64 42 74 50 86 C58 74 64 64 64 50 C64 34 56 26 50 14 Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.9" />
    <circle cx="50" cy="30" r="3" fill="currentColor" />
    <circle cx="50" cy="70" r="3" fill="currentColor" />
    <circle cx="30" cy="50" r="3" fill="currentColor" />
    <circle cx="70" cy="50" r="3" fill="currentColor" />
    <path d="M50 6 V12 M50 88 V94 M6 50 H12 M88 50 H94" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const HennaVineDivider = ({ className = "w-full max-w-xs mx-auto text-[#B69A65] my-6" }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`}>
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B69A65]/60" />
    <svg width="36" height="18" viewBox="0 0 48 24" fill="none" className="shrink-0 text-[#B69A65]">
      <path
        d="M24 2C24 9 14 12 4 12C14 12 24 15 24 22C24 15 34 12 44 12C34 12 24 9 24 2Z"
        fill="currentColor"
        opacity="0.85"
      />
      <circle cx="24" cy="12" r="2.5" fill="#FAF6EE" stroke="currentColor" strokeWidth="1.2" />
    </svg>
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B69A65]/60" />
  </div>
);

export const CornerFlourish = ({ position = "top-left", className = "w-16 h-16 text-[#B69A65]/40" }) => {
  const rotation = {
    "top-left": "rotate-0",
    "top-right": "rotate-90",
    "bottom-right": "rotate-180",
    "bottom-left": "-rotate-90",
  }[position] || "rotate-0";

  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${rotation} ${className} pointer-events-none`}
      aria-hidden="true"
    >
      <path d="M4 56 V18 C4 10 10 4 18 4 H56" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 48 V22 C12 16 16 12 22 12 H48" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx="22" cy="22" r="3" fill="currentColor" />
      <circle cx="4" cy="4" r="2" fill="currentColor" />
    </svg>
  );
};

export const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.888 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413z" />
  </svg>
);

export const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
