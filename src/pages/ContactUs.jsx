import React from 'react';
import { PageHero } from '../components/common/PageHero';
import { EnquiryForm } from '../components/contact/EnquiryForm';
import { SectionHeading } from '../components/common/SectionHeading';
import { HennaVineDivider, HennaCrest, WhatsAppIcon, InstagramIcon } from '../components/common/DecorativeMotifs';
import { BUSINESS_CONFIG } from '../config/business';
import { Phone, Mail, MapPin, Clock, HelpCircle, CheckCircle } from 'lucide-react';

export const ContactUs = () => {
  const whatsappDirectUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(
    BUSINESS_CONFIG.whatsapp.defaultMessage
  )}`;

  const faqs = [
    {
      q: "How early in advance should I book my bridal mehndi?",
      a: "Wedding dates during peak seasons (October through March) book up months in advance. We recommend reaching out as soon as your wedding or sangeet date and venue are finalized to secure your date.",
    },
    {
      q: "How long does bridal mehndi application take?",
      a: "Depending on the intricacy and coverage (e.g. elbow-length hands and feet), bridal application typically takes between 4 to 6 hours. We ensure an unhurried, comfortable pace with rest breaks.",
    },
    {
      q: "Is your mehndi paste 100% natural and safe?",
      a: "Yes, absolutely! We strictly never use black henna, chemical dyes, or chemical enhancers. Our paste is freshly hand-mixed using pure organic Rajasthani henna powder, lemon juice, sugar, and natural essential oils (eucalyptus, cajeput, and tea tree).",
    },
    {
      q: "How can I ensure the deepest, darkest stain for my wedding day?",
      a: "We recommend scheduling your bridal mehndi 48 hours prior to your wedding day for peak oxidation. We seal the dry henna with lemon-sugar syrup, advise keeping the paste on for at least 6–8 hours, and provide an all-natural aftercare oil balm.",
    },
    {
      q: "Do you travel for destination weddings?",
      a: "Yes! Husna Mehndi Art is available for destination weddings and celebrations across India and internationally. Travel and accommodation details can be discussed during our WhatsApp consultation.",
    },
  ];

  return (
    <div className="bg-[#FAF6EE] text-[#292821] min-h-screen">
      
      {/* =========================================================================
          PAGE HERO
          ========================================================================= */}
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Let’s Plan Your Mehndi Experience."
        description="Share a few details about your celebration, and let’s discuss the design you’re looking for. All bookings and consultations are coordinated directly through WhatsApp."
        breadcrumbs={[{ label: "Contact Us", path: "/contact" }]}
        backgroundImage="/images/portfolio/arabic-floral-trail.jpg"
      />

      {/* =========================================================================
          CONTACT SECTION: FORM + VERIFIED BUSINESS DETAILS
          ========================================================================= */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Verified Contact Information & Hours (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#8F7546]">
                Studio &amp; Enquiries
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#292821] mt-1">
                We'd Love to Be Part of Your Journey.
              </h2>
              <p className="text-sm text-[#686458] mt-3 leading-relaxed font-light">
                Whether you have an exact vision in mind or would like artistic recommendations tailored to your wedding lehenga, we are here to help.
              </p>
            </div>

            {/* Direct Quick WhatsApp Card */}
            <div className="p-6 rounded-lg bg-[#263D2C] text-[#FAF6EE] border border-[#B69A65]/40 shadow-xl relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none">
                <HennaCrest className="w-40 h-40 text-[#FAF6EE]" />
              </div>
              <div className="relative z-10">
                <span className="text-[10px] uppercase tracking-widest text-[#D8C294] font-semibold">
                  Fastest Response
                </span>
                <h3 className="font-serif text-xl font-medium text-[#FAF6EE] mt-1">
                  Direct WhatsApp Chat
                </h3>
                <p className="text-xs text-[#FAF6EE]/80 mt-1.5 leading-relaxed font-light">
                  Skip the form and chat with us directly for instant availability checks, photo consultations, and queries.
                </p>
                <div className="mt-4">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#B69A65] hover:bg-[#D8C294] text-[#18291F] font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#18291F]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Verified Studio Details */}
            <div className="p-6 rounded-lg bg-[#F1E8D9]/70 border border-[#B69A65]/30 space-y-5">
              <h3 className="font-serif text-lg font-medium text-[#292821] pb-3 border-b border-[#B69A65]/20">
                Verified Contact Details
              </h3>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#292821]">
                    Studio Location
                  </h4>
                  <p className="text-xs text-[#686458] mt-0.5">
                    {BUSINESS_CONFIG.contact.location}
                  </p>
                  <p className="text-[11px] text-[#8F7546] mt-0.5">
                    {BUSINESS_CONFIG.contact.serviceArea}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#292821]">
                    Phone &amp; WhatsApp
                  </h4>
                  <a
                    href={`tel:${BUSINESS_CONFIG.contact.phone.replace(/[^0-9+]/g, '')}`}
                    className="text-xs text-[#263D2C] hover:underline font-medium block mt-0.5"
                  >
                    {BUSINESS_CONFIG.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#292821]">
                    Email Address
                  </h4>
                  <a
                    href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                    className="text-xs text-[#263D2C] hover:underline block mt-0.5"
                  >
                    {BUSINESS_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-[#263D2C] text-[#D8C294] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#292821]">
                    Operating Hours
                  </h4>
                  <p className="text-xs text-[#686458] mt-0.5">
                    {BUSINESS_CONFIG.contact.workingHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="p-4 rounded-lg bg-[#FAF6EE] border border-[#B69A65]/30 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#292821]">
                  Follow on Instagram
                </p>
                <p className="text-[11px] text-[#8F7546]">
                  {BUSINESS_CONFIG.social.instagramHandle}
                </p>
              </div>
              <a
                href={BUSINESS_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#263D2C] text-[#FAF6EE] text-xs hover:bg-[#18291F] transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Follow</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive WhatsApp Enquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>

        </div>
      </section>

      {/* =========================================================================
          FAQ / BOOKING GUIDELINES ACCORDION
          ========================================================================= */}
      <section className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#F1E8D9]/40 border-t border-[#B69A65]/20">
        <div className="max-w-4xl mx-auto">
          
          <SectionHeading
            eyebrow="FREQUENTLY ASKED"
            title="Mehndi Booking &amp; Care Guidance."
            description="Answers to common questions regarding wedding scheduling, natural henna preparation, and aftercare."
          />

          <div className="mt-12 space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group p-5 rounded-lg bg-[#FAF6EE] border border-[#B69A65]/30 shadow-2xs open:border-[#263D2C]/60 open:shadow-xs transition-all"
              >
                <summary className="flex items-center justify-between cursor-pointer font-serif text-lg font-medium text-[#292821] group-hover:text-[#263D2C] transition-colors list-none">
                  <span className="pr-4">{faq.q}</span>
                  <span className="w-6 h-6 rounded-full bg-[#F1E8D9] group-open:bg-[#263D2C] text-[#292821] group-open:text-[#FAF6EE] flex items-center justify-center text-sm shrink-0 transition-colors">
                    +
                  </span>
                </summary>
                <div className="mt-3 pt-3 border-t border-[#B69A65]/20 text-xs sm:text-sm text-[#686458] leading-relaxed font-light">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
