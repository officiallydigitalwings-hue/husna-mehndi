import React from 'react';
import { HennaVineDivider } from './DecorativeMotifs';

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'center', // 'center' | 'left'
  theme = 'light', // 'light' | 'dark'
  className = '',
}) => {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  const textColor = isDark ? 'text-[#FAF6EE]' : 'text-[#292821]';
  const subColor = isDark ? 'text-[#FAF6EE]/75' : 'text-[#686458]';
  const eyebrowColor = isDark ? 'text-[#D8C294]' : 'text-[#8F7546]';

  return (
    <div
      className={`relative max-w-3xl ${
        isCenter ? 'mx-auto text-center' : 'text-left'
      } ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 mb-3 text-xs uppercase tracking-[0.25em] font-medium ${eyebrowColor}`}
        >
          <span className="w-2 h-2 rotate-45 bg-[#B69A65]/70 inline-block" />
          <span>{eyebrow}</span>
          <span className="w-2 h-2 rotate-45 bg-[#B69A65]/70 inline-block" />
        </div>
      )}

      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.18] ${textColor}`}
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {title}
      </h2>

      {isCenter && <HennaVineDivider className="my-4 max-w-xs" />}

      {description && (
        <p className={`mt-3 text-base sm:text-lg leading-relaxed font-light ${subColor}`}>
          {description}
        </p>
      )}
    </div>
  );
};
