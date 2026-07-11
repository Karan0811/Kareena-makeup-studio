import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { User, Sparkle, ShieldCheck, Clock, MapPin, Smile } from 'lucide-react';

const features = [
  {
    icon: <User className="w-8 h-8 stroke-1" />,
    title: "Personalized Approach",
    description: "Every look is custom-created for your unique features, skin tone, and personal style."
  },
  {
    icon: <Sparkle className="w-8 h-8 stroke-1" />,
    title: "Premium Products Only",
    description: "We use only professional-grade, skin-safe products: MAC, Kryolan, Huda Beauty, NARS, and more."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 stroke-1" />,
    title: "Hygienic Practices",
    description: "Strict hygiene protocols with sanitized brushes and single-use applicators for every client."
  },
  {
    icon: <Clock className="w-8 h-8 stroke-1" />,
    title: "Long-Lasting Formulas",
    description: "Makeup that stays fresh and flawless from the ceremony to the last dance."
  },
  {
    icon: <MapPin className="w-8 h-8 stroke-1" />,
    title: "On-Location Services",
    description: "We come to you — at your home, hotel, or venue anywhere in Indore and beyond."
  },
  {
    icon: <Smile className="w-8 h-8 stroke-1" />,
    title: "Client-First Experience",
    description: "A relaxed, luxurious experience where your comfort and confidence come first."
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-card relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-primary mb-4">Our Promise</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">
            The Studio <span className="text-primary">Difference</span>
          </h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="group flex flex-col items-center text-center p-6 bg-background rounded-md transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-transparent hover:border-primary/20"
            >
              <div className="mb-6 text-foreground group-hover:text-primary transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-4">{feature.title}</h3>
              <p className="font-sans text-sm font-light text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
