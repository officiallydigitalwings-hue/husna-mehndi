import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Heart } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { SERVICES } from '../../data/services';
import { HennaCrest, HennaVineDivider, WhatsAppIcon, InstagramIcon } from './DecorativeMotifs';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(
    BUSINESS_CONFIG.whatsapp.defaultMessage
  )}`;

  return (
    <footer className="relative bg-[#18291F] text-[#FAF6EE] pt-16 pb-12 overflow-hidden border-t-2 border-[#B69A65]/30">
      {/* Decorative background jali pattern */}
      <div className="absolute inset-0 bg-jali-dark pointer-events-none" />

      {/* Subtle Henna Crest watermark */}
      <div className="absolute -right-20 -bottom-20 opacity-5 pointer-events-none">
        <HennaCrest className="w-96 h-96 text-[#FAF6EE]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row with Logo and WhatsApp CTA Banner */}
        <div className="flex flex-col lg:flex-row items-center justify-between pb-12 border-b border-[#B69A65]/20 gap-6">
          <div className="flex items-center gap-4 text-center lg:text-left">
            <div className="w-12 h-12 rounded-full border border-[#B69A65] flex items-center justify-center p-2 bg-[#263D2C] shrink-0">
              <HennaCrest className="w-full h-full text-[#B69A65]" />
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide block">
                Husna Mehndi Art
              </span>
              <span className="text-xs tracking-[0.25em] uppercase text-[#D8C294]">
                Traditional Indian Henna Atelier
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#B69A65] hover:bg-[#D8C294] text-[#18291F] transition-all duration-300 shadow-md hover:scale-102"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#18291F]" />
              <span>Connect on WhatsApp</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider border border-[#FAF6EE]/30 hover:border-[#B69A65] text-[#FAF6EE] hover:text-[#D8C294] transition-all duration-300"
            >
              <span>Booking Details</span>
            </Link>
          </div>
        </div>

        {/* 4-Column Editorial Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-12 border-b border-[#B69A65]/15">
          
          {/* Column 1: Brand Story */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-[#D8C294] tracking-wider uppercase font-medium">
              About The Atelier
            </h3>
            <p className="text-sm text-[#FAF6EE]/80 leading-relaxed font-light">
              Husna Mehndi Art celebrates the sacred ritual of henna. Every pattern is crafted freehand with triple-filtered organic Rajasthani henna paste, ensuring an heirloom dark stain and an unhurried, royal bridal experience.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#263D2C] border border-[#B69A65]/30 text-xs text-[#D8C294]">
                <span>100% Organic & Chemical-Free Henna</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-[#D8C294] tracking-wider uppercase font-medium">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6EE]/80">
              {BUSINESS_CONFIG.navLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-[#D8C294] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D8C294] hover:underline inline-flex items-center gap-1.5"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>Instant WhatsApp Enquiry</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Mehndi Specialties */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-[#D8C294] tracking-wider uppercase font-medium">
              Artistic Services
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF6EE]/80">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <Link
                    to={`/gallery?category=${encodeURIComponent(srv.title)}`}
                    className="hover:text-[#D8C294] transition-colors inline-block py-0.5"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Studio Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-[#D8C294] tracking-wider uppercase font-medium">
              Studio & Bookings
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF6EE]/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B69A65] shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.contact.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B69A65] shrink-0" />
                <a
                  href={`tel:${BUSINESS_CONFIG.contact.phone.replace(/[^0-9+]/g, '')}`}
                  className="hover:text-[#D8C294] transition-colors"
                >
                  {BUSINESS_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B69A65] shrink-0" />
                <a
                  href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                  className="hover:text-[#D8C294] transition-colors"
                >
                  {BUSINESS_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#B69A65] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-[#FAF6EE]/70">
                  {BUSINESS_CONFIG.contact.workingHours}
                </span>
              </li>
            </ul>

            {/* Social Follow */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider text-[#D8C294] mb-2 font-medium">
                Follow Our Work
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={BUSINESS_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#263D2C] hover:bg-[#B69A65] text-[#FAF6EE] hover:text-[#18291F] border border-[#B69A65]/30 flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#263D2C] hover:bg-[#B69A65] text-[#FAF6EE] hover:text-[#18291F] border border-[#B69A65]/30 flex items-center justify-center transition-colors"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Copyright & Pure Enquiry Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#FAF6EE]/60 gap-4">
          <p>© {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.</p>
          <p className="text-center md:text-right">
            Enquiry-based bespoke bookings via WhatsApp. Handcrafted with precision &amp; care.
          </p>
        </div>
      </div>
    </footer>
  );
};
