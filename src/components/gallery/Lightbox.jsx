import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import { buildDesignEnquiryUrl } from '../../config/business';
import { WhatsAppIcon } from '../common/DecorativeMotifs';

export const Lightbox = ({
  items = [],
  currentIndex = 0,
  isOpen = false,
  onClose,
  onNext,
  onPrev,
}) => {
  const currentItem = items[currentIndex];

  // Handle keyboard events (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNext();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !currentItem) return null;

  const enquiryUrl = buildDesignEnquiryUrl(currentItem.title, currentItem.category);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md transition-all duration-300"
      role="dialog"
      aria-modal="true"
      aria-label="Image Lightbox Preview"
      onClick={onClose}
    >
      {/* Top action bar */}
      <div
        className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between z-20 text-[#FAF6EE]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-widest text-[#D8C294] font-medium bg-[#18291F]/80 px-3 py-1 rounded-full border border-[#B69A65]/30">
            {currentIndex + 1} of {items.length}
          </span>
          <span className="text-xs text-[#FAF6EE]/70 hidden sm:inline-block">
            {currentItem.category}
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2.5 rounded-full bg-[#18291F]/80 hover:bg-[#263D2C] text-[#FAF6EE] hover:text-[#D8C294] border border-[#B69A65]/30 transition-colors focus:outline-none focus:ring-2 focus:ring-[#B69A65]"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Prev / Next navigation buttons */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-3 sm:left-6 z-20 p-3 rounded-full bg-[#18291F]/70 hover:bg-[#263D2C] text-[#FAF6EE] hover:text-[#D8C294] border border-[#B69A65]/30 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#B69A65]"
        aria-label="Previous Image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-3 sm:right-6 z-20 p-3 rounded-full bg-[#18291F]/70 hover:bg-[#263D2C] text-[#FAF6EE] hover:text-[#D8C294] border border-[#B69A65]/30 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#B69A65]"
        aria-label="Next Image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image & Caption Container */}
      <div
        className="relative max-w-5xl w-full max-h-[85vh] mx-4 flex flex-col items-center justify-center z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative group overflow-hidden rounded-md border border-[#B69A65]/30 shadow-2xl bg-[#18291F]">
          <img
            src={currentItem.image}
            alt={currentItem.alt || currentItem.title}
            className="max-h-[68vh] w-auto max-w-full object-contain mx-auto select-none"
            loading="lazy"
          />
        </div>

        {/* Caption and WhatsApp Enquiry */}
        <div className="mt-4 w-full max-w-2xl bg-[#18291F]/90 backdrop-blur-md p-4 sm:p-5 rounded-md border border-[#B69A65]/30 text-center text-[#FAF6EE]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <span className="text-[11px] uppercase tracking-wider text-[#D8C294] font-medium block">
                {currentItem.category}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-medium text-[#FAF6EE]">
                {currentItem.title}
              </h3>
              <p className="text-xs text-[#FAF6EE]/75 mt-1 max-w-md line-clamp-2">
                {currentItem.caption}
              </p>
            </div>

            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#B69A65] hover:bg-[#D8C294] text-[#18291F] transition-all duration-300 shadow-md shrink-0 active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#18291F]" />
              <span>Enquire Design</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
