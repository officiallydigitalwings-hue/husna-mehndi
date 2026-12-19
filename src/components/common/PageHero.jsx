import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { HennaVineDivider, HennaCrest } from './DecorativeMotifs';

export const PageHero = ({
  eyebrow = "HUSNA MEHNDI ART",
  title,
  description,
  breadcrumbs = [],
  backgroundImage = "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1600&auto=format&fit=crop",
}) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#18291F] text-[#FAF6EE] overflow-hidden border-b border-[#B69A65]/30">
      {/* Background photographic treatment with rich dark green/gold vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt="Mehndi Art Background"
          className="w-full h-full object-cover object-center opacity-25 filter blur-[0.5px] scale-105 transition-transform duration-1000"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18291F] via-[#18291F]/80 to-[#18291F]/90" />
        <div className="absolute inset-0 bg-jali-dark pointer-events-none" />
      </div>

      {/* Decorative center crest watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
        <HennaCrest className="w-80 h-80 text-[#FAF6EE]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumb Navigation */}
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center space-x-2 text-xs tracking-wider uppercase mb-6 text-[#FAF6EE]/70"
          >
            <Link to="/" className="hover:text-[#D8C294] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-[#B69A65]/70" />
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-[#D8C294] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#D8C294] font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-3 text-xs uppercase tracking-[0.3em] font-medium text-[#D8C294]">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#B69A65]" />
          <span>{eyebrow}</span>
          <span className="w-1.5 h-1.5 rotate-45 bg-[#B69A65]" />
        </div>

        {/* Title */}
        <h1
          className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#FAF6EE] leading-[1.12]"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {title}
        </h1>

        <HennaVineDivider className="my-5 max-w-xs" />

        {/* Supporting description */}
        {description && (
          <p className="mt-4 text-base sm:text-lg text-[#FAF6EE]/80 max-w-2xl mx-auto leading-relaxed font-light">
            {description}
          </p>
        )}
      </div>
    </section>
  );
};
