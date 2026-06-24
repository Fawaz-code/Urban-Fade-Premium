import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const testimonials = [
  {
    name: "Marcus Johnson",
    city: "Chicago, IL",
    rating: 5,
    text: "Urban Fade isn't just a barbershop, it's an experience. James gave me the sharpest fade I've ever had. The hot towel shave is an absolute must. Worth every penny.",
    initials: "MJ"
  },
  {
    name: "David Chen",
    city: "Evanston, IL",
    rating: 5,
    text: "I've been looking for a master barber since I moved to the city. Found Michael at Urban Fade and I'm never going anywhere else. The attention to detail is unmatched.",
    initials: "DC"
  },
  {
    name: "Robert Williams",
    city: "Chicago, IL",
    rating: 5,
    text: "The atmosphere alone is worth the visit. It feels like an exclusive club. Ethan took his time to understand exactly what I wanted and delivered perfection.",
    initials: "RW"
  },
  {
    name: "Thomas Anderson",
    city: "Oak Park, IL",
    rating: 5,
    text: "Daniel is a wizard with the straight razor. My beard has never looked better. Professional, clean, and a genuinely relaxing environment.",
    initials: "TA"
  },
  {
    name: "Jonathan Wright",
    city: "Chicago, IL",
    rating: 5,
    text: "From the moment you walk in, you're treated like VIP. Premium service, excellent conversation, and a flawless haircut. Highly recommended.",
    initials: "JW"
  }
];

export default function TestimonialsSection() {
  const [ref, isVisible] = useIntersectionObserver();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-px bg-white/5 -translate-y-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary"></div>
            <span className="text-primary tracking-widest text-sm uppercase font-semibold">Client Voices</span>
            <div className="h-px w-8 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">The Verdict</h2>
        </div>

        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className="flex-[0_0_100%] md:flex-[0_0_60%] min-w-0 px-4 transition-opacity duration-300"
                  style={{ opacity: selectedIndex === index ? 1 : 0.4 }}
                >
                  <div className="bg-[#111111] border border-white/10 p-8 md:p-12 relative h-full">
                    <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10" />
                    
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                    </div>
                    
                    <p className="text-gray-300 text-lg md:text-xl font-light italic mb-10 leading-relaxed">
                      "{testimonial.text}"
                    </p>
                    
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary text-primary flex items-center justify-center font-serif text-xl font-bold">
                        {testimonial.initials}
                      </div>
                      <div>
                        <h4 className="text-white font-serif font-bold text-lg">{testimonial.name}</h4>
                        <p className="text-primary text-sm tracking-wider uppercase">{testimonial.city}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 mt-12">
            <button 
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:text-black transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <div 
                  key={index} 
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    selectedIndex === index ? 'bg-primary w-6' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button 
              onClick={scrollNext}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:text-black transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
