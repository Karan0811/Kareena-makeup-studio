import React from 'react';
import { motion } from 'framer-motion';
import aboutImage from '@assets/WhatsApp_Image_2026-07-11_at_2.05.32_AM_(1)_1783715777182.jpeg';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-muted/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 z-0 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-sm shadow-xl relative z-10 max-w-md mx-auto lg:max-w-none">
              <img 
                src={aboutImage} 
                alt="Kareena - Professional Makeup Artist" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Accent border frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-primary/30 rounded-sm z-0 hidden md:block max-w-md lg:max-w-none" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="max-w-xl mx-auto lg:mx-0"
          >
            <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-8">
              Meet <span className="text-primary">Kareena</span>
            </h2>
            
            <div className="space-y-6 font-sans text-muted-foreground font-light leading-relaxed mb-10 text-sm md:text-base">
              <p>
                Hi, I'm Kareena &mdash; a Lakmé Certified Makeup Artist based in Indore with 2.5 years of experience in the beauty industry. My passion is creating personalized beauty experiences that enhance your natural features while delivering flawless, camera-ready results.
              </p>
              <p>
                I work with brides, models, content creators, and clients seeking elegant makeup artistry for special occasions and professional shoots. I am committed to creating looks that not only enhance beauty but also inspire confidence.
              </p>
              <p>
                My approach is always collaborative &mdash; I listen, I consult, and I create, ensuring every client receives a look tailored to their unique style and vision.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-border">
              <div>
                <p className="font-serif text-3xl text-foreground mb-1">2.5+</p>
                <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground mb-1">Lakmé</p>
                <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground">Certified Artist</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground mb-1">100+</p>
                <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground">Happy Clients</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground mb-1">50K+</p>
                <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground">Avg Insta Reach</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
