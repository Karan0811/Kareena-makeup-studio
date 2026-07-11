import React from 'react';
import Navigation from '@/components/sections/Navigation';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Portfolio from '@/components/sections/Portfolio';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Brands from '@/components/sections/Brands';
import BookingProcess from '@/components/sections/BookingProcess';
import Testimonials from '@/components/sections/Testimonials';
import FAQ from '@/components/sections/FAQ';
import BookingForm from '@/components/sections/BookingForm';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import FloatingWhatsApp from '@/components/sections/FloatingWhatsApp';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navigation />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Brands />
        <BookingProcess />
        <Testimonials />
        <FAQ />
        <BookingForm />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
