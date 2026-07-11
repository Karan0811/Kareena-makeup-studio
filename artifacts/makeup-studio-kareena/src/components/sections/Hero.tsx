import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '@assets/IMG_8481_1783715263785.JPG';

export default function Hero() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 z-10" />
        <img
          src={heroImage}
          alt="Luxury Bridal Makeup"
          className="w-full h-full object-cover object-center scale-105"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 md:px-6 max-w-4xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-white mb-6 leading-tight drop-shadow-sm">
            Where Every Bride <br className="hidden md:block" />
            <span className="font-light">Becomes Art</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="font-sans text-sm md:text-base text-white/90 uppercase tracking-[0.2em] mb-10 drop-shadow-sm"
        >
          Lakmé Certified Makeup Artist &mdash; Indore, Madhya Pradesh
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            onClick={() => window.open('https://wa.me/918871302697?text=' + encodeURIComponent('Hi Kareena! I would like to enquire about your makeup services. Please let me know your availability.'), '_blank')}
            className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-3.5 rounded font-sans text-xs md:text-sm uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
          >
            Book Your Appointment
          </button>
          <button
            onClick={() => scrollTo('#portfolio')}
            className="w-full sm:w-auto border border-white text-white px-8 py-3.5 rounded font-sans text-xs md:text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all"
          >
            View Portfolio
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollTo('#about')}
      >
        <span className="text-white/70 text-xs uppercase tracking-widest font-sans">Scroll</span>
        <div className="w-px h-12 bg-white/30 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="w-full h-1/2 bg-white absolute top-0 left-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
