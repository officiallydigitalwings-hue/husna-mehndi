import React, { useState } from 'react';
import { BUSINESS_CONFIG } from '../../config/business';
import { WhatsAppIcon } from './DecorativeMotifs';
import { X, MessageCircle } from 'lucide-react';

export const FloatingWhatsApp = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(
    BUSINESS_CONFIG.whatsapp.defaultMessage
  )}`;

  return (
    <aside
      aria-label="WhatsApp Quick Enquiry"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2"
    >
      {/* Subtle floating badge on hover or initial glance */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 py-1.5 px-3 bg-[#18291F] text-[#FAF6EE] text-xs rounded-full border border-[#B69A65]/40 shadow-xl animate-in fade-in duration-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-medium tracking-wide">Quick Mehndi Enquiry</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-[#FAF6EE]/60 hover:text-white ml-1 p-0.5"
            aria-label="Dismiss quick enquiry badge"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main WhatsApp Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        aria-label="Chat with Husna Mehndi Art on WhatsApp"
        className="group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#263D2C] hover:bg-[#18291F] text-[#FAF6EE] border-2 border-[#B69A65] shadow-2xl transition-all duration-300 hover:scale-108 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#B69A65]/40"
      >
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1 rounded-full bg-[#B69A65] opacity-25 group-hover:opacity-40 animate-ping pointer-events-none" />
        
        {/* WhatsApp Icon */}
        <WhatsAppIcon className="w-7 h-7 text-[#D8C294] transition-transform duration-300 group-hover:rotate-6" />
      </a>
    </aside>
  );
};
