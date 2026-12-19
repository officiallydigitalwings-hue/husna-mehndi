import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { HennaCrest, WhatsAppIcon } from './DecorativeMotifs';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Handle scroll detection for navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu upon navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Determine styling based on scroll & page
  const isTransparent = isHomePage && !isScrolled;

  const navbarBg = isTransparent
    ? 'bg-transparent text-[#FAF6EE]'
    : 'bg-[#FAF6EE]/95 backdrop-blur-md text-[#292821] shadow-xs border-b border-[#B69A65]/20';

  const linkActiveColor = isTransparent
    ? 'text-[#D8C294] font-medium'
    : 'text-[#263D2C] font-semibold';

  const linkInactiveColor = isTransparent
    ? 'text-[#FAF6EE]/90 hover:text-white'
    : 'text-[#292821]/80 hover:text-[#263D2C]';

  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(
    BUSINESS_CONFIG.whatsapp.defaultMessage
  )}`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navbarBg}`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-24">
            
            {/* Brand Logo & Wordmark */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#B69A65]/50 rounded-sm py-1"
              aria-label="Husna Mehndi Art Homepage"
            >
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-[#B69A65]/50 flex items-center justify-center p-1.5 transition-transform duration-300 group-hover:scale-105 bg-[#18291F]">
                <HennaCrest className="w-full h-full text-[#B69A65]" />
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-serif text-xl sm:text-2xl md:text-2xl font-semibold tracking-wide leading-tight transition-colors ${
                    isTransparent ? 'text-[#FAF6EE]' : 'text-[#18291F]'
                  }`}
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  Husna Mehndi Art
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.22em] font-sans transition-colors ${
                    isTransparent ? 'text-[#D8C294]' : 'text-[#8F7546]'
                  }`}
                >
                  Traditional Henna Studio
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
              {BUSINESS_CONFIG.navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative text-sm tracking-wider uppercase transition-colors py-1 focus:outline-none ${
                      isActive ? linkActiveColor : linkInactiveColor
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-[#B69A65] transition-all duration-300"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Action & WhatsApp CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-xs hover:shadow-md active:scale-95 bg-[#263D2C] hover:bg-[#18291F] text-[#FAF6EE] border border-[#B69A65]/40"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#D8C294]" />
                <span>Book on WhatsApp</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#B69A65] ${
                  isTransparent ? 'text-[#FAF6EE] hover:bg-white/10' : 'text-[#292821] hover:bg-[#F1E8D9]'
                }`}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay / Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#18291F]/95 backdrop-blur-lg flex flex-col justify-between pt-24 pb-8 px-6 md:hidden animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          {/* Decorative motif in background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5">
            <HennaCrest className="w-80 h-80 text-[#FAF6EE]" />
          </div>

          <div className="flex flex-col space-y-6 mt-4 relative z-10">
            <div className="pb-4 border-b border-[#B69A65]/20">
              <p className="text-xs uppercase tracking-[0.25em] text-[#D8C294] font-medium">
                Menu Navigation
              </p>
            </div>

            <nav className="flex flex-col space-y-4">
              {BUSINESS_CONFIG.navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between text-2xl font-serif py-2 border-b border-[#FAF6EE]/10 transition-colors ${
                      isActive ? 'text-[#D8C294] font-semibold pl-2' : 'text-[#FAF6EE]/90 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#B69A65]/60" />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Mobile Footer CTAs */}
          <div className="relative z-10 pt-6 border-t border-[#B69A65]/20 flex flex-col gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-3.5 px-6 rounded-full bg-[#B69A65] text-[#18291F] font-semibold text-sm tracking-wide shadow-md active:scale-98"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#18291F]" />
              <span>Direct WhatsApp Booking</span>
            </a>

            <div className="text-center text-xs text-[#FAF6EE]/60 space-y-1">
              <p>{BUSINESS_CONFIG.contact.serviceArea}</p>
              <p className="text-[#D8C294]">{BUSINESS_CONFIG.contact.phone}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
