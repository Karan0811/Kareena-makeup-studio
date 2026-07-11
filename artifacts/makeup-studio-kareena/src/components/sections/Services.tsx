import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Sparkles, Heart, PartyPopper, Wand2, Music, Crown, Star, StarHalf } from 'lucide-react';

const services = [
  {
    icon: <Crown className="w-6 h-6 stroke-1" />,
    title: "Bridal Makeup",
    description: "Flawless, long-lasting bridal looks designed to photograph beautifully and last all day."
  },
  {
    icon: <Heart className="w-6 h-6 stroke-1" />,
    title: "Engagement & Sangeet",
    description: "Romantic, radiant looks for your engagement ceremony and vibrant, joyful looks for your Sangeet night."
  },
  {
    icon: <Star className="w-6 h-6 stroke-1" />,
    title: "Reception Makeup",
    description: "Glamorous evening looks for your reception — dramatic, polished, and unforgettable."
  },
  {
    icon: <PartyPopper className="w-6 h-6 stroke-1" />,
    title: "Party & Occasion",
    description: "Glamorous, bold, and celebratory looks for every special occasion."
  },
  {
    icon: <Sparkles className="w-6 h-6 stroke-1" />,
    title: "Editorial Makeup",
    description: "Avant-garde, conceptual looks for editorial, magazine, and creative shoots."
  },
  {
    icon: <StarHalf className="w-6 h-6 stroke-1" />,
    title: "Fashion Shoot",
    description: "Runway-ready looks tailored to complement every fashion concept and aesthetic."
  },
  {
    icon: <Wand2 className="w-6 h-6 stroke-1" />,
    title: "Hairstyling",
    description: "Bridal and occasion hairstyling — braids, updos, and blowouts to complement every look."
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-primary mb-4">Our Expertise</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">
            Bespoke Services
          </h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="group bg-background p-8 rounded-sm border border-transparent hover:border-secondary/40 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">{service.title}</h3>
              <p className="font-sans text-sm font-light text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
