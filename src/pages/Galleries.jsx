import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHero } from '../components/common/PageHero';
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/gallery';
import { GalleryCard } from '../components/gallery/GalleryCard';
import { Lightbox } from '../components/gallery/Lightbox';
import { SectionHeading } from '../components/common/SectionHeading';
import { HennaVineDivider, HennaCrest, WhatsAppIcon } from '../components/common/DecorativeMotifs';
import { BUSINESS_CONFIG } from '../config/business';
import { Sparkles, Filter } from 'lucide-react';

export const Galleries = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  // Active category state
  const [selectedCategory, setSelectedCategory] = useState('All Designs');

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Sync category from URL search params if present
  useEffect(() => {
    if (categoryParam && GALLERY_CATEGORIES.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory('All Designs');
    }
  }, [categoryParam]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All Designs') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  // Filter items
  const filteredItems =
    selectedCategory === 'All Designs'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  // Open Lightbox
  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
  };

  const handleNextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const whatsappGeneralUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(
    "Hello Husna Mehndi Art! I was browsing your gallery and would like to enquire about a custom design."
  )}`;

  return (
    <div className="bg-[#FAF6EE] text-[#292821] min-h-screen">
      
      {/* =========================================================================
          PAGE HERO
          ========================================================================= */}
      <PageHero
        eyebrow="PORTFOLIO &amp; ARCHIVE"
        title="Every Design Has Its Own Beauty."
        description="Explore a collection of authentic mehndi artistry, from deeply intricate full-arm bridal heirlooms to flowing Arabic trails and delicate engagement haath-phool."
        breadcrumbs={[{ label: "Galleries", path: "/gallery" }]}
        backgroundImage="/images/portfolio/bridal-feet-pair.jpg"
      />

      {/* =========================================================================
          GALLERY CONTENT & CATEGORY FILTERS
          ========================================================================= */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Category Filter Pills */}
        <div className="flex flex-col items-center justify-center mb-12">
          <div className="flex items-center gap-2 mb-4 text-xs uppercase tracking-widest text-[#8F7546] font-semibold">
            <Filter className="w-3.5 h-3.5 text-[#B69A65]" />
            <span>Filter By Mehndi Genre</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-3xl">
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              // Calculate count for this category
              const count =
                cat === 'All Designs'
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((item) => item.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#B69A65]/40 cursor-pointer ${
                    isActive
                      ? 'bg-[#263D2C] text-[#FAF6EE] shadow-md border border-[#B69A65]'
                      : 'bg-[#F1E8D9] text-[#292821] hover:bg-[#E8DCCB] border border-[#B69A65]/20'
                  }`}
                  aria-pressed={isActive}
                >
                  <span>{cat}</span>
                  <span
                    className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-[#18291F] text-[#D8C294]' : 'bg-[#FAF6EE] text-[#8F7546]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-[#F1E8D9]/50 rounded-lg border border-[#B69A65]/30">
            <p className="font-serif text-xl text-[#292821]">No designs found in this category.</p>
            <button
              onClick={() => handleCategoryChange('All Designs')}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#263D2C] text-[#FAF6EE] text-xs font-semibold uppercase tracking-wider"
            >
              Show All Designs
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item, index) => (
              <GalleryCard
                key={item.id}
                item={item}
                onSelect={() => handleOpenLightbox(index)}
              />
            ))}
          </div>
        )}

        {/* Bottom Gallery Help Banner */}
        <div className="mt-20 p-8 rounded-lg bg-[#F1E8D9]/70 border border-[#B69A65]/40 text-center max-w-3xl mx-auto shadow-xs">
          <HennaCrest className="w-10 h-10 text-[#B69A65] mx-auto mb-3" />
          <h3 className="font-serif text-2xl font-medium text-[#292821]">
            Have an Inspiring Design in Mind?
          </h3>
          <p className="text-xs sm:text-sm text-[#686458] mt-2 max-w-xl mx-auto leading-relaxed font-light">
            Found a design you adore or have reference screenshots for your special day? Share them directly with Husna on WhatsApp for personalized advice and custom quotation.
          </p>
          <div className="mt-5">
            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#263D2C] hover:bg-[#18291F] text-[#FAF6EE] font-semibold text-xs uppercase tracking-wider shadow-md hover:scale-102 transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#D8C294]" />
              <span>Share Reference on WhatsApp</span>
            </a>
          </div>
        </div>

      </section>

      {/* =========================================================================
          LIGHTBOX MODAL
          ========================================================================= */}
      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={handleCloseLightbox}
        onNext={handleNextLightbox}
        onPrev={handlePrevLightbox}
      />

    </div>
  );
};
