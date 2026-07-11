import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: "01",
    title: "Inquiry",
    description: "Reach out via Instagram DM, WhatsApp, or email. Share your event details, date, and vision."
  },
  {
    number: "02",
    title: "Consultation",
    description: "We connect for a personal consultation — in person or online — to discuss your aesthetic and inspiration."
  },
  {
    number: "03",
    title: "Booking Confirmation",
    description: "Confirm your date with a booking agreement and advance payment to secure your slot."
  },
  {
    number: "04",
    title: "Look Planning",
    description: "I curate a personalized mood board and product selection tailored to your features and event."
  },
  {
    number: "05",
    title: "Makeup Session",
    description: "Enjoy a luxurious, relaxed, and professional makeup experience at your location."
  },
  {
    number: "06",
    title: "Final Transformation",
    description: "Reveal your most beautiful self — camera-ready, flawless, and completely confident."
  }
];

export default function BookingProcess() {
  return (
    <section className="py-24 md:py-32 bg-card relative">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-16 md:mb-24">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-primary mb-4">The Journey</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">
            How It <span className="text-primary">Works</span>
          </h2>
        </div>

        <div className="relative">
          {/* Central Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />
          
          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:justify-start' : 'md:justify-end'
                  } md:mb-12`}
                >
                  {/* Timeline Dot (Desktop) */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary z-10" />
                  
                  {/* Content Card */}
                  <div className={`w-full md:w-[45%] bg-background p-8 rounded-sm shadow-sm border border-transparent hover:border-primary/20 transition-all duration-300 ${
                    isEven ? 'md:pr-12' : 'md:pl-12'
                  }`}>
                    <div className="font-serif text-5xl text-muted-foreground/20 absolute -top-4 -right-2 md:right-auto pointer-events-none select-none">
                      {step.number}
                    </div>
                    <div className="relative z-10">
                      <span className="inline-block font-sans text-xs font-medium text-primary mb-3">STEP {step.number}</span>
                      <h3 className="font-serif text-2xl text-foreground mb-3">{step.title}</h3>
                      <p className="font-sans text-sm font-light text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
