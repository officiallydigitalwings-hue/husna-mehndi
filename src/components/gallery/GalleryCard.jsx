import React from 'react';
import { ZoomIn, MessageCircle } from 'lucide-react';
import { buildDesignEnquiryUrl } from '../../config/business';
import { WhatsAppIcon } from '../common/DecorativeMotifs';

export const GalleryCard = ({ item, onSelect }) => {
  const enquiryUrl = buildDesignEnquiryUrl(item.title, item.category);

  // Aspect ratio classes
  const aspectClasses = {
    tall: 'aspect-[3/4]',
    square: 'aspect-square',
    wide: 'aspect-[4/3]',
  }[item.aspect] || 'aspect-[3/4]';

  return (
    <div className="group relative overflow-hidden rounded-md bg-[#18291F] border border-[#B69A65]/30 shadow-xs hover:shadow-xl transition-all duration-500">
      {/* Image container */}
      <div className={`w-full ${aspectClasses} overflow-hidden cursor-pointer`} onClick={onSelect}>
        <img
          src={item.image}
          alt={item.alt || item.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
        />
      </div>

      {/* Elegant Hover Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#18291F] via-[#18291F]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 pointer-events-none"
      >
        {/* Top Tag & Zoom Icon */}
        <div className="flex items-center justify-between pointer-events-auto">
          <span className="text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full bg-[#18291F]/90 text-[#D8C294] border border-[#B69A65]/40 backdrop-blur-xs">
            {item.category}
          </span>
          <button
            onClick={onSelect}
            className="w-8 h-8 rounded-full bg-[#FAF6EE] text-[#18291F] flex items-center justify-center shadow-md hover:bg-[#D8C294] transition-colors focus:outline-none"
            aria-label={`View ${item.title}`}
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Details & Quick WhatsApp CTA */}
        <div className="pointer-events-auto pt-4">
          <h3
            onClick={onSelect}
            className="font-serif text-lg font-medium text-[#FAF6EE] cursor-pointer hover:text-[#D8C294] transition-colors leading-snug line-clamp-1"
          >
            {item.title}
          </h3>
          <p className="text-xs text-[#FAF6EE]/75 mt-1 line-clamp-2 font-light">
            {item.caption}
          </p>

          <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#FAF6EE]/15">
            <button
              onClick={onSelect}
              className="text-xs text-[#D8C294] hover:text-[#FAF6EE] font-medium tracking-wide uppercase flex items-center gap-1"
            >
              <span>View Details</span>
            </button>
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#263D2C] hover:bg-[#B69A65] text-[#FAF6EE] hover:text-[#18291F] border border-[#B69A65]/40 transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>Enquire</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
