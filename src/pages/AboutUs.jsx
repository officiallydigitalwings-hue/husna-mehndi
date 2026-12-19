import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Sparkles, HeartHandshake, ShieldCheck, Clock, Crown, Compass } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { HennaVineDivider, HennaCrest, WhatsAppIcon } from '../components/common/DecorativeMotifs';
import { SERVICES } from '../data/services';

export const AboutUs = () => {
  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(
    "Hello Husna Mehndi Art! I was reading about your atelier on your website and would love to enquire about your availability."
  )}`;

  return (
    <div className="bg-[#FAF6EE] text-[#292821]">
      
      {/* =========================================================================
          PAGE HERO
          ========================================================================= */}
      <PageHero
        eyebrow="ABOUT OUR ATELIER"
        title="The Passion Behind Every Pattern."
        description="Discover the creativity, dedication, and artistic expression behind Husna Mehndi Art. Handcrafting bespoke heirlooms for your most cherished moments."
        breadcrumbs={[{ label: "About Us", path: "/about" }]}
        backgroundImage="/images/portfolio/bridal-hands-duo.jpg"
      />

      {/* =========================================================================
          ARTIST INTRODUCTION & ATELIER STORY
          Editorial 2-Column Section
          ========================================================================= */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Artist at Work Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative border offset */}
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#B69A65]/40 rounded-lg pointer-events-none hidden sm:block" />
                
                <div className="relative overflow-hidden rounded-lg shadow-2xl bg-[#18291F] aspect-[4/5]">
                  <img
                    src="/images/portfolio/gulf-bold-floral.jpg"
                    alt="Intricate traditional floral henna artwork"
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18291F]/90 via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-md bg-[#18291F]/95 backdrop-blur-md border border-[#B69A65]/30 text-xs text-[#FAF6EE]">
                    <p className="font-serif text-sm font-medium text-[#D8C294]">
                      Husna Mehndi Art
                    </p>
                    <p className="text-[11px] text-[#FAF6EE]/75 mt-0.5">
                      Dedicated to preserving traditional henna craft through mindful contemporary expression.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Personal Journey & Philosophy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#8F7546]">
                <span className="w-2 h-2 rotate-45 bg-[#B69A65]" />
                <span>The Story of Our Craft</span>
              </div>

              <h2
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#292821] leading-[1.18]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Where Heritage Meets Modern Artistic Grace.
              </h2>

              <HennaVineDivider className="mx-0 max-w-xs" />

              <p className="text-base sm:text-lg text-[#686458] leading-relaxed font-light">
                Founded with a deep reverence for traditional Indian adornment, <strong>Husna Mehndi Art</strong> began as an innate devotion to fine lines, cultural storytelling, and the joy that henna brings to every wedding celebration.
              </p>

              <p className="text-sm sm:text-base text-[#686458] leading-relaxed font-light">
                What sets our atelier apart is an unwavering focus on <em>the bride’s experience</em>. Applying bridal mehndi is not merely a service; it is an intimate ritual that marks the threshold of a new life chapter. During hours of intricate application, we prioritize warmth, gentle pacing, and peaceful focus so you can relax, laugh with loved ones, and savor every moment.
              </p>

              <p className="text-sm sm:text-base text-[#686458] leading-relaxed font-light">
                Every pattern is drawn freehand without mechanical stencils, allowing the organic curves of each floral bel, peacock motif, and geometric jaal to naturally complement the unique contours of your hands and arms.
              </p>

              {/* Editable Placeholder Note for Artist's Story */}
              <div className="p-4 rounded-md bg-[#F1E8D9]/70 border border-[#B69A65]/30 text-xs text-[#686458] space-y-1">
                <p className="font-semibold text-[#263D2C] uppercase tracking-wider text-[11px]">
                  Bespoke Artist Philosophy
                </p>
                <p>
                  We believe that mehndi is an authentic art form that cannot be rushed. Each bride is treated to a personalized consultation to harmonize her henna with her jewelry, lehenga motifs, and personal love story.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#263D2C] hover:bg-[#18291F] text-[#FAF6EE] font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-md hover:scale-102"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#D8C294]" />
                  <span>Enquire For Your Celebration</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          ARTISTIC PHILOSOPHY & PILLARS
          ========================================================================= */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#F1E8D9]/40 border-y border-[#B69A65]/20">
        <div className="max-w-7xl mx-auto">
          
          <SectionHeading
            eyebrow="CORE PRINCIPLES"
            title="The Four Pillars of Our Artistry."
            description="Our philosophy centers on respect for ancient heritage, flawless execution, and client wellbeing."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            
            {/* Pillar 1 */}
            <div className="p-6 rounded-lg bg-[#FAF6EE] border border-[#B69A65]/30 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center mb-5 border border-[#B69A65]/40">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-medium text-[#292821]">
                  Patience &amp; Precision
                </h3>
                <p className="text-xs sm:text-sm text-[#686458] mt-2.5 leading-relaxed font-light">
                  Never rushed. Every stroke, micro-dot, and delicate leaf is drawn with unhurried devotion, ensuring crisp clarity that endures.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#B69A65]/20">
                <span className="text-[10px] uppercase tracking-widest text-[#8F7546] font-semibold">
                  Meticulous Detail
                </span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-6 rounded-lg bg-[#FAF6EE] border border-[#B69A65]/30 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center mb-5 border border-[#B69A65]/40">
                  <Leaf className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-medium text-[#292821]">
                  100% Organic Purity
                </h3>
                <p className="text-xs sm:text-sm text-[#686458] mt-2.5 leading-relaxed font-light">
                  We formulate our own paste with pure Sojat henna leaves and natural essential oils. Strictly zero chemical dyes or PPD.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#B69A65]/20">
                <span className="text-[10px] uppercase tracking-widest text-[#8F7546] font-semibold">
                  Skin Safety First
                </span>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="p-6 rounded-lg bg-[#FAF6EE] border border-[#B69A65]/30 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center mb-5 border border-[#B69A65]/40">
                  <Crown className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-medium text-[#292821]">
                  Cultural Reverence
                </h3>
                <p className="text-xs sm:text-sm text-[#686458] mt-2.5 leading-relaxed font-light">
                  Honoring the timeless iconography of Indian bridal lore — peacocks for grace, lotus for new beginnings, and mandalas for eternity.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#B69A65]/20">
                <span className="text-[10px] uppercase tracking-widest text-[#8F7546] font-semibold">
                  Sacred Traditions
                </span>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="p-6 rounded-lg bg-[#FAF6EE] border border-[#B69A65]/30 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center mb-5 border border-[#B69A65]/40">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-medium text-[#292821]">
                  Personal Storytelling
                </h3>
                <p className="text-xs sm:text-sm text-[#686458] mt-2.5 leading-relaxed font-light">
                  Your henna should reflect your unique bond. We seamlessly weave your couple monogram, meeting skylines, or favorite motifs into the art.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#B69A65]/20">
                <span className="text-[10px] uppercase tracking-widest text-[#8F7546] font-semibold">
                  Bespoke Expression
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          THE APPLICATION EXPERIENCE / PROCESS
          ========================================================================= */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto">
          
          <SectionHeading
            eyebrow="THE EXPERIENCE"
            title="From Consultation to Deep Mahogany Stain."
            description="How we ensure an effortless, serene, and unforgettable mehndi celebration."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-14 relative">
            
            {/* Step 1 */}
            <div className="relative p-6 rounded-lg bg-[#F1E8D9]/50 border border-[#B69A65]/30">
              <span className="font-serif text-4xl text-[#B69A65]/50 font-bold block mb-2">
                01
              </span>
              <h4 className="font-serif text-lg font-medium text-[#292821]">
                Bespoke Consultation
              </h4>
              <p className="text-xs text-[#686458] mt-2 leading-relaxed">
                We review your wedding outfits, jewelry, preferred coverage (wrist, mid-forearm, or elbow), and elements you wish to incorporate.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative p-6 rounded-lg bg-[#F1E8D9]/50 border border-[#B69A65]/30">
              <span className="font-serif text-4xl text-[#B69A65]/50 font-bold block mb-2">
                02
              </span>
              <h4 className="font-serif text-lg font-medium text-[#292821]">
                Fresh Organic Henna Prep
              </h4>
              <p className="text-xs text-[#686458] mt-2 leading-relaxed">
                48 hours prior to your ceremony, we fresh-mix our organic henna with premium essential oils, ensuring maximum dye release and safety.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative p-6 rounded-lg bg-[#F1E8D9]/50 border border-[#B69A65]/30">
              <span className="font-serif text-4xl text-[#B69A65]/50 font-bold block mb-2">
                03
              </span>
              <h4 className="font-serif text-lg font-medium text-[#292821]">
                Mindful Application
              </h4>
              <p className="text-xs text-[#686458] mt-2 leading-relaxed">
                A calm, comfortable session at your home or venue. We use ultra-fine hand-rolled cones for razor-sharp micro lines and symmetric curves.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative p-6 rounded-lg bg-[#F1E8D9]/50 border border-[#B69A65]/30">
              <span className="font-serif text-4xl text-[#B69A65]/50 font-bold block mb-2">
                04
              </span>
              <h4 className="font-serif text-lg font-medium text-[#292821]">
                Aftercare &amp; Rich Oxidation
              </h4>
              <p className="text-xs text-[#686458] mt-2 leading-relaxed">
                We seal the design with lemon-sugar syrup and provide our natural clove-oil aftercare instructions for that breathtaking dark burgundy stain.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          DESIGN SPECIALTIES
          Visual Showcase with direct Gallery links
          ========================================================================= */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#18291F] text-[#FAF6EE]">
        <div className="absolute inset-0 bg-jali-dark pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          
          <SectionHeading
            eyebrow="OUR SPECIALTIES"
            title="Styles Perfected with Devotion."
            description="Explore the distinct genres of mehndi we specialize in for modern and traditional ceremonies."
            theme="dark"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {SERVICES.slice(0, 3).map((srv) => (
              <div
                key={srv.id}
                className="group relative overflow-hidden rounded-lg bg-[#263D2C] border border-[#B69A65]/40 shadow-xl flex flex-col justify-between"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700"
                  />
                </div>

                <div className="p-6">
                  <span className="text-[10px] uppercase tracking-widest text-[#D8C294]">
                    {srv.idealFor}
                  </span>
                  <h4 className="font-serif text-2xl font-medium text-[#FAF6EE] mt-1">
                    {srv.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#FAF6EE]/80 mt-2 leading-relaxed font-light">
                    {srv.shortDescription}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#FAF6EE]/15 flex items-center justify-between">
                    <Link
                      to={`/gallery?category=${encodeURIComponent(srv.title)}`}
                      className="text-xs uppercase tracking-wider text-[#D8C294] font-semibold flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <span>Explore {srv.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          CLOSING CTA
          ========================================================================= */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-center">
        <div className="max-w-3xl mx-auto">
          <HennaCrest className="w-12 h-12 text-[#B69A65] mx-auto mb-4" />
          
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#292821] leading-[1.2]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Planning Your Upcoming Celebration?
          </h2>

          <HennaVineDivider className="my-5 max-w-xs" />

          <p className="text-base sm:text-lg text-[#686458] leading-relaxed font-light mb-8">
            Dates for wedding seasons fill quickly. Connect with us early to check our availability, discuss design styles, and secure your booking.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#263D2C] hover:bg-[#18291F] text-[#FAF6EE] font-semibold text-xs uppercase tracking-widest border border-[#B69A65] shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#D8C294]" />
              <span>DISCUSS ON WHATSAPP</span>
            </a>

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent hover:bg-[#F1E8D9] text-[#292821] font-semibold text-xs uppercase tracking-widest border border-[#B69A65]/40 transition-all duration-300"
            >
              <span>VIEW CONTACT DETAILS</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
