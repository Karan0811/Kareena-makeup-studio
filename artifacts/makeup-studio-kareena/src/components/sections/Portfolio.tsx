import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// Real portfolio images
import img1 from '@assets/IMG_8481_1783715263785.JPG';
import img2 from '@assets/IMG_8251_1783715281773.JPG';
import img3 from '@assets/IMG_8502_1783715359903.JPG';
import img4 from '@assets/IMG_8508_1783715314964.JPG';
import img5 from '@assets/GDAZ9106_1783715245744.JPG';
import img6 from '@assets/IMG_8992_1783715373141.PNG';
import img7 from '@assets/Copy_of_0H8A5194_1783715391370.JPG';
import img8 from '@assets/Copy_of_0H8A5195_1783715391371.JPG';
import img9 from '@assets/Copy_of_0H8A5196_1783715391408.JPG';
import img10 from '@assets/Copy_of_0H8A5197_1783715391409.JPG';
import img11 from '@assets/Copy_of_1P2A8382_1783715413932.JPG';
import img12 from '@assets/AIRW9691_1783715439791.JPG';
import img13 from '@assets/IMG_1235_1783715561022.JPG';
import img14 from '@assets/IMG_1237.JPG_1783715941177.jpeg';
import img15 from '@assets/IMG_1935_1783762657336.PNG';
import img16 from '@assets/IMG_1283_1783715967568.PNG';
import img17 from '@assets/IMG_3943_1783716037778.JPG';
import img18 from '@assets/IMG_4674_1783716075342.PNG';
import img19 from '@assets/IMG_0552_1783716146685.JPG';
import img20 from '@assets/IMG_0547_1783716169607.JPG';
import img21 from '@assets/IMG_1099.JPG_1783716215724.jpeg';
import img22 from '@assets/IMG_1939_1783716233901.PNG';
import img23 from '@assets/WhatsApp_Image_2026-06-15_at_1.32.15_AM_(2)_1783716262485.jpeg';
import img24 from '@assets/WhatsApp_Image_2026-06-15_at_1.32.15_AM_1783716262485.jpeg';
import img25 from '@assets/WhatsApp_Image_2026-06-07_at_9.47.18_PM_1783716276112.jpeg';
import img26 from '@assets/IMG_1941_1783716285786.PNG';
import img27 from '@assets/IMG_1099.JPG_1783716754695.jpeg';

const categories = ['All', 'Bridal', 'Reception', 'Party', 'Editorial'];

const portfolioItems = [
  // Bridal
  { id: 1,  src: img1,  category: 'Bridal',    alt: 'Bridal Makeup Portrait' },
  { id: 2,  src: img2,  category: 'Bridal',    alt: 'Full Bridal Look' },
  { id: 3,  src: img3,  category: 'Bridal',    alt: 'Radiant Bride' },
  { id: 4,  src: img4,  category: 'Bridal',    alt: 'HD Bridal Makeup Close-up' },
  { id: 5,  src: img5,  category: 'Bridal',    alt: 'Traditional Bridal Look' },
  { id: 8,  src: img8,  category: 'Bridal',    alt: 'Glamorous Bridal Look' },
  { id: 9,  src: img9,  category: 'Bridal',    alt: 'Bridal Makeup Look' },
  { id: 10, src: img10, category: 'Bridal',    alt: 'Bridal Glam Look' },
  { id: 11, src: img11, category: 'Bridal',    alt: 'Bridal Makeup Look' },
  { id: 19, src: img19, category: 'Bridal',    alt: 'Client Bridal Look' },
  { id: 20, src: img20, category: 'Bridal',    alt: 'Client Bridal Side Portrait' },
  // Reception
  { id: 23, src: img23, category: 'Reception', alt: 'Client Reception Look' },
  { id: 24, src: img24, category: 'Reception', alt: 'Client Reception Glam' },
  // Party
  { id: 25, src: img25, category: 'Party',     alt: 'Client Party Makeup' },
  { id: 26, src: img26, category: 'Party',     alt: 'Client Evening Look', cover: true },
  { id: 27, src: img27, category: 'Party',     alt: 'Client Party Look' },
  // Editorial — Look 1: Black Hood & Tears (same shoot, 3 images → one full row at lg)
  { id: 13, src: img13, category: 'Editorial', alt: 'Black Hood Editorial — Eyes Open' },
  { id: 14, src: img14, category: 'Editorial', alt: 'Black Hood Editorial — Eyes Closed' },
  { id: 16, src: img16, category: 'Editorial', alt: 'Black Hood Editorial — Golden Necklace' },
  // Editorial — Look 2: Skull SFX (same shoot, 3 images → one full row at lg)
  { id: 12, src: img12, category: 'Editorial', alt: 'Skull SFX — Dark Portrait' },
  { id: 17, src: img17, category: 'Editorial', alt: 'Skull SFX — Daylight Close-up' },
  { id: 18, src: img18, category: 'Editorial', alt: 'Skull SFX — Front Facing', cover: true },
  // Editorial — Look 3: Blue Moon (standalone)
  { id: 15, src: img15, category: 'Editorial', alt: 'Blue Moon Graphic Eye Art', cover: true },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center mb-12">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-primary mb-4">Our Work</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-10 text-center">
            The Portfolio
          </h2>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 font-sans text-xs md:text-sm uppercase tracking-wider rounded-full transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-transparent text-muted-foreground hover:bg-muted'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry/Grid Gallery */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                role="button"
                tabIndex={0}
                aria-label={`View ${item.alt}`}
                className={`relative group cursor-pointer overflow-hidden rounded-sm shadow-sm ${
                  index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'
                }`}
                onClick={() => openLightbox(index)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openLightbox(index)}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${'cover' in item && item.cover ? 'object-cover object-center' : 'object-contain'}`}
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-sans text-sm uppercase tracking-widest border-b border-white pb-1">View</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              aria-label="Close lightbox"
              className="absolute top-6 right-6 text-white/70 hover:text-white z-10 transition-colors"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>

            <button
              aria-label="Previous image"
              className="absolute left-4 md:left-10 text-white/50 hover:text-white p-2 z-10"
              onClick={prevImage}
            >
              <ChevronLeft size={48} strokeWidth={1} />
            </button>

            <img
              src={filteredItems[lightboxIndex].src}
              alt={filteredItems[lightboxIndex].alt}
              className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              aria-label="Next image"
              className="absolute right-4 md:right-10 text-white/50 hover:text-white p-2 z-10"
              onClick={nextImage}
            >
              <ChevronRight size={48} strokeWidth={1} />
            </button>

            <div className="absolute bottom-6 text-center text-white/70 font-sans text-sm tracking-widest uppercase">
              {filteredItems[lightboxIndex].category} Look
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
