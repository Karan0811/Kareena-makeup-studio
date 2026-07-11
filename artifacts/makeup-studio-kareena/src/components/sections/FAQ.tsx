import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I book an appointment?",
    answer: "Reach out via WhatsApp, Instagram DM, or email with your event date and details. I'll confirm availability and guide you through the booking process."
  },
  {
    question: "Do you travel outside Indore?",
    answer: "Yes, I am available for bookings across Madhya Pradesh and beyond. Travel charges may apply depending on the location."
  },
  {
    question: "Is an advance payment required?",
    answer: "Yes, a booking advance is required to secure your slot. This is non-refundable and confirms your appointment in my calendar."
  },
  {
    question: "How early should I book?",
    answer: "For bridal bookings, I recommend securing your date at least 3–6 months in advance, especially for wedding season. For other occasions, 2–4 weeks is ideal."
  },
  {
    question: "What products do you use?",
    answer: "I use only professional-grade brands including MAC, Kryolan, Huda Beauty, NARS, L'Oreal, and more — all skin-safe and long-lasting."
  },
  {
    question: "How long does a bridal makeup session take?",
    answer: "A full bridal session typically takes 2–3 hours depending on the complexity of the look. Please plan accordingly."
  },
  {
    question: "Do you offer skin prep advice?",
    answer: "Yes — during your consultation, I'll share personalized skincare recommendations to ensure your skin is ready for a flawless application."
  },
  {
    question: "Can I request a specific look or bring references?",
    answer: "Absolutely. I encourage you to share inspiration images and references during your consultation so I can create a look tailored exactly to your vision."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 md:py-32 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-border">
              <AccordionTrigger className="font-serif text-lg md:text-xl hover:no-underline hover:text-primary transition-colors text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="font-sans text-muted-foreground font-light text-base leading-relaxed pt-2 pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
