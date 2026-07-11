import React from 'react';
import logo from '@assets/KM_logo_new_1_1783713927146.png';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded overflow-hidden shadow-sm bg-white p-1">
                <img src={logo} alt="KM Logo" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col text-primary-foreground">
                <span className="font-serif text-xl font-medium leading-none tracking-wide uppercase">
                  Makeup Studio
                </span>
                <span className="font-sans text-sm font-light tracking-widest opacity-80 mt-1 uppercase">
                  by Kareena
                </span>
              </div>
            </div>
            <p className="font-serif italic text-lg opacity-90 leading-relaxed max-w-xs">
              "Crafting beauty, one look at a time."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] mb-6 font-semibold opacity-60">Quick Links</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li><a href="#home" onClick={(e) => scrollTo(e, '#home')} className="hover:opacity-70 transition-opacity">Home</a></li>
              <li><a href="#about" onClick={(e) => scrollTo(e, '#about')} className="hover:opacity-70 transition-opacity">About</a></li>
              <li><a href="#portfolio" onClick={(e) => scrollTo(e, '#portfolio')} className="hover:opacity-70 transition-opacity">Portfolio</a></li>
              <li><a href="#testimonials" onClick={(e) => scrollTo(e, '#testimonials')} className="hover:opacity-70 transition-opacity">Testimonials</a></li>
              <li><a href="#booking" onClick={(e) => scrollTo(e, '#booking')} className="hover:opacity-70 transition-opacity">Book Appointment</a></li>
            </ul>
          </div>

          {/* Services List */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] mb-6 font-semibold opacity-60">Services</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li>Bridal Makeup</li>
              <li>Engagement Makeup</li>
              <li>Reception Looks</li>
              <li>Party & Occasions</li>
              <li>Editorial & Fashion</li>
              <li>Hairstyling & Draping</li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] mb-6 font-semibold opacity-60">Contact</h4>
            <ul className="space-y-4 font-sans text-sm mb-8">
              <li>Indore, Madhya Pradesh</li>
              <li>+91 8871302697</li>
              <li>madhwanikareenamua@gmail.com</li>
            </ul>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/makeupstudio_by_kareena" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/share/1GavFuZBqV/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                <Facebook size={20} />
              </a>
              <a href="https://wa.me/918871302697" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-xs opacity-60">
          <p>&copy; {new Date().getFullYear()} Makeup Studio by Kareena. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms & Conditions</a>
            <a href="#" className="hover:underline">Booking Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
