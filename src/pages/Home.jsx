import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Check, Sparkles, HeartHandshake, Leaf, Clock, Crown, Eye } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SERVICES } from '../data/services';
import { GALLERY_ITEMS } from '../data/gallery';
import { SectionHeading } from '../components/common/SectionHeading';
import { HennaVineDivider, HennaCrest, WhatsAppIcon, CornerFlourish } from '../components/common/DecorativeMotifs';

export const Home = () => {
  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(
    BUSINESS_CONFIG.whatsapp.defaultMessage
  )}`;

  // Filter preview gallery items (6 distinct items)
  const previewGallery = GALLERY_ITEMS.filter((item) => item.featured).slice(0, 6);

  return (
    <div className="relative overflow-hidden bg-[#FAF6EE]">

      {/* =========================================================================
          SECTION 1 — FULL-SCREEN HERO (~90-100svh)
          Editorial split & layered photography treatment
          ========================================================================= */}
      <section
        className="relative min-h-[92svh] md:min-h-screen flex items-center justify-center bg-[#18291F] text-[#FAF6EE] pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
        aria-label="Welcome Hero"
      >
        {/* Real photographic background with restrained atmospheric overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/portfolio/bridal-hands-duo.jpg"
            alt="Intricate bridal mehndi art on hands with bridal wedding jewelry"
            className="w-full h-full object-cover object-center scale-102 opacity-45 filter brightness-[0.8] contrast-[1.05]"
            loading="eager"
          />
          {/* Subtle vignetting and warm green/gold color grade */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#18291F] via-[#18291F]/70 to-[#18291F]/85" />
          <div className="absolute inset-0 bg-jali-dark pointer-events-none" />
        </div>

        {/* Decorative corner flourishes */}
        <div className="absolute top-28 left-6 hidden lg:block">
          <CornerFlourish position="top-left" className="w-20 h-20 text-[#B69A65]/30" />
        </div>
        <div className="absolute top-28 right-6 hidden lg:block">
          <CornerFlourish position="top-right" className="w-20 h-20 text-[#B69A65]/30" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
          
          {/* Subtle brand crest */}
          <div className="mb-4 w-12 h-12 rounded-full border border-[#B69A65]/40 flex items-center justify-center p-2.5 bg-[#263D2C]/80 backdrop-blur-xs">
            <HennaCrest className="w-full h-full text-[#D8C294]" />
          </div>

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-[#FAF6EE]/10 border border-[#B69A65]/30 backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D8C294]" />
            <span className="text-xs uppercase tracking-[0.28em] font-medium text-[#D8C294]">
              THE ART OF TRADITIONAL MEHNDI
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D8C294]" />
          </div>

          {/* Large Editorial Headline */}
          <h1
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight text-[#FAF6EE] leading-[1.1] max-w-4xl"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Every Detail Tells a <span className="italic font-normal text-[#D8C294]">Beautiful Story.</span>
          </h1>

          <HennaVineDivider className="my-6 max-w-sm text-[#B69A65]" />

          {/* Supporting Copy */}
          <p className="max-w-2xl text-base sm:text-xl text-[#FAF6EE]/85 font-light leading-relaxed mb-8 sm:mb-10">
            Celebrate your special moments with beautifully crafted mehndi designs, created with passion, precision, and an eye for every intricate detail.
          </p>

          {/* Two Prominent CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#B69A65] hover:bg-[#D8C294] text-[#18291F] font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 border border-[#FAF6EE]/20"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#18291F]" />
              <span>BOOK YOUR MEHNDI</span>
            </a>

            <Link
              to="/gallery"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent hover:bg-[#FAF6EE]/10 text-[#FAF6EE] hover:text-[#D8C294] font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 border border-[#FAF6EE]/30"
            >
              <span>EXPLORE OUR DESIGNS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Subtle scroll indicator */}
          <div className="mt-14 sm:mt-16 flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity">
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#D8C294] mb-1 font-light">
              Scroll To Discover
            </span>
            <ChevronDown className="w-4 h-4 text-[#B69A65] animate-bounce" />
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 — BRAND INTRODUCTION
          Warm editorial image-and-text composition
          ========================================================================= */}
      <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Editorial Image Composition with decorative frame */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Back decorative frame */}
                <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#B69A65]/40 rounded-lg pointer-events-none hidden sm:block" />
                
                {/* Main photograph */}
                <div className="relative overflow-hidden rounded-lg shadow-2xl bg-[#18291F] aspect-[4/5]">
                  <img
                    src="/images/portfolio/arabic-arm-wrap.jpg"
                    alt="Intricate Arabic henna vine wrapping around arm and hand"
                    className="w-full h-full object-cover object-center filter contrast-[1.02]"
                    loading="lazy"
                  />
                  {/* Subtle caption pill */}
                  <div className="absolute bottom-4 left-4 right-4 bg-[#18291F]/90 backdrop-blur-md p-3.5 rounded-md border border-[#B69A65]/30 text-xs text-[#FAF6EE] flex items-center justify-between">
                    <div>
                      <p className="font-serif font-medium text-[#D8C294]">Patience &amp; Devotion</p>
                      <p className="text-[10px] text-[#FAF6EE]/75">Handcrafted organic henna artistry</p>
                    </div>
                    <Leaf className="w-4 h-4 text-[#B69A65] shrink-0" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Narrative Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#8F7546]">
                <span className="w-2 h-2 rotate-45 bg-[#B69A65]" />
                <span>The Atelier &amp; Philosophy</span>
              </div>

              <h2
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#292821] leading-[1.18]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                An Art That Makes Every Celebration Special.
              </h2>

              <HennaVineDivider className="mx-0 max-w-xs" />

              <p className="text-base sm:text-lg text-[#686458] leading-relaxed font-light">
                Mehndi is not merely an ornament; it is a timeless celebration of joy, blessings, and cultural elegance. At <strong>Husna Mehndi Art</strong>, every stroke is drawn with mindful precision, honoring centuries of tradition while infusing contemporary grace into each design.
              </p>

              <p className="text-sm sm:text-base text-[#686458] leading-relaxed font-light">
                Whether you are a bride preparing for the most memorable day of your life, an engagement couple seeking delicate haath-phool patterns, or a family celebrating a festive milestone, we take the time to understand your vision. We believe that true artistry lies in the fine details: razor-sharp symmetry, fluid botanical vines, and an unhurried, comfortable application experience.
              </p>

              {/* Genuine Feature Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-md bg-[#F1E8D9]/70 border border-[#B69A65]/30">
                  <div className="w-6 h-6 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-[#292821]">
                      100% Organic Henna
                    </h4>
                    <p className="text-xs text-[#686458] mt-0.5">
                      Hand-mixed with essential eucalyptus and tea tree oils.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-md bg-[#F1E8D9]/70 border border-[#B69A65]/30">
                  <div className="w-6 h-6 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-[#292821]">
                      Custom Storytelling
                    </h4>
                    <p className="text-xs text-[#686458] mt-0.5">
                      Bridal motifs featuring custom initials and symbols.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-4 flex items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#263D2C] hover:bg-[#18291F] text-[#FAF6EE] font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-md hover:scale-102"
                >
                  <span>Learn About Our Journey</span>
                  <ArrowRight className="w-4 h-4 text-[#D8C294]" />
                </Link>
                <Link
                  to="/gallery"
                  className="text-xs uppercase tracking-wider text-[#8F7546] hover:text-[#263D2C] font-semibold underline underline-offset-4"
                >
                  View Galleries
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 — MEHNDI SERVICES
          Varied editorial presentation for relevant offerings
          ========================================================================= */}
      <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#F1E8D9]/50 border-y border-[#B69A65]/20">
        <div className="max-w-7xl mx-auto">
          
          <SectionHeading
            eyebrow="BESPOKE ARTISTRY"
            title="Mehndi Designs for Every Occasion."
            description="From opulent multi-layered bridal ceremonies to understated contemporary wrist accents, discover our tailored offerings."
          />

          {/* Varied Editorial Grid: Featured Bridal spanning 2 cols or highlighted */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
            {SERVICES.map((service, index) => {
              const serviceEnquiryUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(
                `Hello Husna Mehndi Art!\n\nI am interested in booking your "${service.title}" service for my upcoming event. Please share more details and availability.`
              )}`;

              return (
                <div
                  key={service.id}
                  className="group relative flex flex-col justify-between bg-[#FAF6EE] rounded-lg border border-[#B69A65]/30 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500"
                >
                  {/* Service Image with ratio */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#18291F]">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18291F]/80 via-transparent to-transparent opacity-80" />
                    
                    {/* Badge */}
                    <div className="absolute bottom-3 left-3">
                      <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-[#FAF6EE]/90 text-[#263D2C] backdrop-blur-xs">
                        {service.duration}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#8F7546] font-medium mb-1">
                        {service.tagline}
                      </p>
                      <h3 className="font-serif text-2xl font-medium text-[#292821] group-hover:text-[#263D2C] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#686458] mt-2.5 leading-relaxed font-light">
                        {service.shortDescription}
                      </p>

                      {/* Highlights */}
                      <ul className="mt-4 space-y-1.5 border-t border-[#B69A65]/20 pt-4">
                        {service.highlights.slice(0, 3).map((hl, i) => (
                          <li key={i} className="text-xs text-[#292821]/80 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B69A65] shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom CTA */}
                    <div className="mt-6 pt-4 border-t border-[#B69A65]/20 flex items-center justify-between">
                      <Link
                        to={`/gallery?category=${encodeURIComponent(service.title)}`}
                        className="text-xs uppercase tracking-wider text-[#8F7546] hover:text-[#263D2C] font-semibold flex items-center gap-1"
                      >
                        <span>View Work</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <a
                        href={serviceEnquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#263D2C] hover:bg-[#18291F] text-[#FAF6EE] transition-all hover:scale-102"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-[#D8C294]" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4 — ARTISTIC HIGHLIGHTS
          Intricate close-ups and asymmetric editorial composition
          ========================================================================= */}
      <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#18291F] text-[#FAF6EE]">
        <div className="absolute inset-0 bg-jali-dark pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          
          <SectionHeading
            eyebrow="FINE ARTISTRY"
            title="The Mastery in Every Micro-Line."
            description="True luxury in mehndi is revealed up close: razor-thin strokes, organic textures, and rich natural oxidation."
            theme="dark"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-14 items-center">
            
            {/* Card 1: Tall close-up */}
            <div className="md:col-span-4 relative group">
              <div className="aspect-[3/4] overflow-hidden rounded-lg border border-[#B69A65]/30 shadow-2xl bg-[#263D2C]">
                <img
                  src="/images/portfolio/arabic-floral-trail.jpg"
                  alt="Close-up of shaded floral Arabic mehndi trail"
                  className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="mt-4">
                <span className="text-[10px] uppercase tracking-widest text-[#D8C294]">
                  Micro-Precision
                </span>
                <h4 className="font-serif text-xl font-medium text-[#FAF6EE]">
                  Shaded Petal Silhouettes
                </h4>
                <p className="text-xs text-[#FAF6EE]/75 mt-1 font-light">
                  Exact gradient shading within blooming floral petals, framed by delicate leaf sprays and negative space.
                </p>
              </div>
            </div>

            {/* Card 2: Center Feature (larger) */}
            <div className="md:col-span-5 relative group">
              <div className="aspect-[4/5] overflow-hidden rounded-lg border-2 border-[#B69A65]/50 shadow-2xl bg-[#263D2C]">
                <img
                  src="/images/portfolio/bridal-feet-vines.jpg"
                  alt="Intricate bridal feet mehndi design"
                  className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="mt-4">
                <span className="text-[10px] uppercase tracking-widest text-[#D8C294]">
                  Bridal Splendor
                </span>
                <h4 className="font-serif text-2xl font-medium text-[#FAF6EE]">
                  Cascading Feet Garlands
                </h4>
                <p className="text-sm text-[#FAF6EE]/80 mt-1 font-light">
                  Flowing asymmetrical floral trails designed to frame bridal anklets (payal) with bespoke elegance.
                </p>
              </div>
            </div>

            {/* Card 3: Deep Stain & Cone */}
            <div className="md:col-span-3 space-y-8">
              <div className="group">
                <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#B69A65]/30 shadow-xl bg-[#263D2C]">
                  <img
                    src="/images/portfolio/rose-swirl-palm.jpg"
                    alt="Artistic spiral rose mehndi pattern on hand"
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3">
                  <span className="text-[10px] uppercase tracking-widest text-[#D8C294]">
                    Artistic Expression
                  </span>
                  <h4 className="font-serif text-lg font-medium text-[#FAF6EE]">
                    Spiral Rose Motifs
                  </h4>
                  <p className="text-xs text-[#FAF6EE]/75 mt-0.5 font-light">
                    Modern curved swirls combined with rich organic henna paste for dramatic celebratory depth.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#263D2C]/60 border border-[#B69A65]/30">
                <p className="text-xs italic text-[#D8C294] font-serif leading-relaxed">
                  "Every bride deserves the luxury of patience. We never rush the craft."
                </p>
                <p className="text-[10px] uppercase tracking-widest text-[#FAF6EE]/70 mt-2 font-medium">
                  — Husna Mehndi Atelier
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5 — GALLERY PREVIEW
          Selected real photography preview with link to complete gallery
          ========================================================================= */}
      <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto">
          
          <SectionHeading
            eyebrow="SELECTED PORTFOLIO"
            title="A Glimpse of Our Artistry."
            description="Explore authentic captures of our recent bridal, Arabic, and traditional celebrations."
          />

          {/* Grid of 6 distinct gallery highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-14">
            {previewGallery.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-lg bg-[#18291F] border border-[#B69A65]/30 shadow-md hover:shadow-xl transition-all duration-500"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt || item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#18291F] via-[#18291F]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                  <div className="flex justify-end">
                    <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-[#18291F]/90 text-[#D8C294] border border-[#B69A65]/40">
                      {item.category}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-serif text-lg font-medium text-[#FAF6EE] line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#FAF6EE]/80 mt-1 line-clamp-2 font-light">
                      {item.caption}
                    </p>
                    <div className="mt-3 pt-2 border-t border-[#FAF6EE]/20 flex items-center justify-between">
                      <Link
                        to="/gallery"
                        className="text-xs uppercase tracking-wider text-[#D8C294] font-medium flex items-center gap-1"
                      >
                        <span>View In Gallery</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Link to view complete gallery */}
          <div className="mt-14 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#263D2C] hover:bg-[#18291F] text-[#FAF6EE] font-semibold text-xs uppercase tracking-widest border border-[#B69A65] shadow-lg hover:shadow-xl hover:scale-102 transition-all duration-300"
            >
              <span>VIEW COMPLETE GALLERY</span>
              <ArrowRight className="w-4 h-4 text-[#D8C294]" />
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 6 — WHY CHOOSE HUSNA MEHNDI ART?
          Genuine business strengths without fake numbers or invented claims
          ========================================================================= */}
      <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#F1E8D9]/40 border-t border-[#B69A65]/20">
        <div className="max-w-7xl mx-auto">
          
          <SectionHeading
            eyebrow="GENUINE CRAFTSMANSHIP"
            title="Why Choose Husna Mehndi Art?"
            description="Our commitment to authentic artistry, uncompromising skin safety, and warm personal attention."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-14">
            {BUSINESS_CONFIG.strengths.map((item, index) => {
              // Icon mapping
              const IconComp = {
                Sparkles: Sparkles,
                Leaf: Leaf,
                HeartHandshake: HeartHandshake,
                Clock: Clock,
                Crown: Crown,
              }[item.icon] || Sparkles;

              return (
                <div
                  key={index}
                  className="p-6 rounded-lg bg-[#FAF6EE] border border-[#B69A65]/30 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center mb-4 border border-[#B69A65]/40">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-lg font-medium text-[#292821]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#686458] mt-2 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#B69A65]/20">
                    <span className="text-[10px] uppercase tracking-widest text-[#8F7546] font-semibold">
                      Signature Quality
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 7 — BOOKING CTA
          Strong deep-green background with elegant typography and WhatsApp CTA
          ========================================================================= */}
      <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#18291F] text-[#FAF6EE] overflow-hidden border-t-2 border-[#B69A65]/30">
        <div className="absolute inset-0 bg-jali-dark pointer-events-none" />
        
        {/* Subtle background crest */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
          <HennaCrest className="w-96 h-96 text-[#FAF6EE]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-4 text-xs uppercase tracking-[0.3em] font-medium text-[#D8C294]">
            <span className="w-1.5 h-1.5 rotate-45 bg-[#B69A65]" />
            <span>RESERVE YOUR CELEBRATION</span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#B69A65]" />
          </div>

          <h2
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#FAF6EE] leading-[1.12]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Let’s Make Your Special Day More Beautiful.
          </h2>

          <HennaVineDivider className="my-6 max-w-sm text-[#B69A65]" />

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#FAF6EE]/85 font-light leading-relaxed mb-10">
            Tell us about your occasion, preferred mehndi style, date, and location. We’ll be happy to discuss your requirements and create something truly unforgettable.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#B69A65] hover:bg-[#D8C294] text-[#18291F] font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 border border-[#FAF6EE]/20"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#18291F]" />
              <span>ENQUIRE ON WHATSAPP</span>
            </a>

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent hover:bg-[#FAF6EE]/10 text-[#FAF6EE] hover:text-[#D8C294] font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 border border-[#FAF6EE]/30"
            >
              <span>SEND DETAILED ENQUIRY</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
