import React from 'react';
import { MapPin, Phone, Mail, Instagram, Clock, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          
          {/* Contact Details */}
          <div>
            <h2 className="font-serif text-3xl mb-8 text-foreground">Let's Connect</h2>
            <div className="space-y-6 font-sans">
              <a href="https://www.instagram.com/makeupstudio_by_kareena" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                  <Instagram size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-foreground/60 mb-1">Instagram</p>
                  <p className="text-sm font-medium">@makeupstudio_by_kareena</p>
                </div>
              </a>
              
              <a href="https://wa.me/918871302697" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-foreground/60 mb-1">WhatsApp / Phone</p>
                  <p className="text-sm font-medium">+91 8871302697</p>
                </div>
              </a>
              
              <a href="mailto:madhwanikareenamua@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-foreground/60 mb-1">Email</p>
                  <p className="text-sm font-medium">madhwanikareenamua@gmail.com</p>
                </div>
              </a>
              
              <div className="flex items-center gap-4 text-muted-foreground group">
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-foreground/60 mb-1">Location</p>
                  <p className="text-sm font-medium">Indore, Madhya Pradesh</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="lg:col-span-1 h-[300px] lg:h-auto w-full bg-muted relative rounded-sm overflow-hidden border border-border">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117763.5565730248!2d75.79380946261545!3d22.724228427909335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1709664534567!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Studio Location"
            ></iframe>
          </div>

          {/* Business Hours */}
          <div className="bg-background p-8 rounded-sm border border-border flex flex-col justify-center">
            <div className="flex items-center gap-3 text-primary mb-6">
              <Clock size={24} />
              <h3 className="font-serif text-2xl text-foreground">Hours & Info</h3>
            </div>
            
            <div className="space-y-4 font-sans text-sm text-muted-foreground">
              <div className="flex justify-between border-b border-border/50 pb-2">
                <span>Monday &mdash; Sunday</span>
                <span className="font-medium text-foreground">8:00 AM &mdash; 8:00 PM</span>
              </div>
              <div className="pt-4 space-y-2">
                <p className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Available for on-location and destination weddings
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Prior appointment is mandatory
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Trial makeup available upon request (charges apply)
                </p>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-border flex items-center gap-4">
              <span className="font-sans text-xs uppercase tracking-widest text-foreground/60">Follow Us</span>
              <a href="https://www.instagram.com/makeupstudio_by_kareena" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/share/1GavFuZBqV/" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
