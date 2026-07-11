import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: "The makeup and hair were absolutely fabulous! You did such a great job and I just loved the entire look. Everything was so perfectly done and exactly the way I wanted. Thank you for making me feel so beautiful!",
    author: "Happy Client"
  },
  {
    text: "Thank you so much Kareena for the makeup — I was so satisfied with the look. I got so many compliments. Thanks for understanding the requirement and executing it to perfection.",
    author: "Happy Client"
  },
  {
    text: "The makeup was beautiful and exactly what I wanted. It lasted all day without needing touch-ups and looked amazing in every photo. Thank you for making me feel so special!",
    author: "Happy Client"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 md:mb-24">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-primary mb-4">Kind Words</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">
            Client <span className="text-primary">Love</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-card p-8 md:p-10 rounded-sm shadow-sm relative flex flex-col"
            >
              <div className="text-primary/20 mb-6">
                <Quote size={48} />
              </div>
              
              <p className="font-serif italic text-lg leading-relaxed text-foreground mb-8 flex-grow">
                "{testimonial.text}"
              </p>
              
              <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                <span className="font-sans text-sm font-medium uppercase tracking-widest text-muted-foreground">
                  &mdash; {testimonial.author}
                </span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-secondary text-secondary" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
