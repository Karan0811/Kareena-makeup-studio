import React from 'react';

const brands = [
  "Forever52", "Huda Beauty", "PAC", "Kryolan", "NARS", 
  "L'Oreal", "Maybelline", "MAC", "Rare Beauty", "Kay Beauty"
];

// Duplicate for seamless loop
const scrollBrands = [...brands, ...brands, ...brands];

export default function Brands() {
  return (
    <section className="py-16 md:py-24 bg-background border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-10 text-center">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground">Premium Products We Use</p>
      </div>

      <div className="relative w-full flex overflow-x-hidden">
        {/* Gradient Masks for smooth fade at edges */}
        <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee whitespace-nowrap">
          {scrollBrands.map((brand, index) => (
            <div 
              key={index} 
              className="mx-8 md:mx-16 flex items-center justify-center text-foreground/80 hover:text-primary transition-colors duration-300"
            >
              <span className="font-serif text-2xl md:text-3xl italic tracking-wide">{brand}</span>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); } /* Since we duplicated array 3 times */
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
