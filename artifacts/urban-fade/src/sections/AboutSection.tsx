import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

export default function AboutSection() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="about" className="py-24 md:py-32 bg-[#111111] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] pointer-events-none rounded-full" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div ref={ref} className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
              <div className="absolute inset-0 border-2 border-primary/30 translate-x-6 translate-y-6"></div>
              <img 
                src="/images/about.png" 
                alt="Master Barber at Work" 
                className="relative z-10 w-full h-full object-cover shadow-2xl grayscale-[20%]"
              />
              {/* Badge overlay */}
              <div className="absolute -bottom-8 -left-8 z-20 bg-black border border-primary p-6 shadow-xl hidden md:block">
                <div className="text-primary font-serif text-5xl font-bold mb-1">10<span className="text-3xl">+</span></div>
                <div className="text-white text-xs tracking-widest uppercase font-medium">Years of<br/>Mastery</div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-primary"></div>
              <span className="text-primary tracking-widest text-sm uppercase font-semibold">The Urban Fade Story</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight">
              More than a haircut.<br />
              A <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#F3E5AB]">grooming ritual</span>.
            </h2>
            
            <div className="space-y-6 text-gray-400 font-light text-lg">
              <p>
                Urban Fade is Chicago's premium American barbershop dedicated to exceptional grooming experiences, modern hairstyles, luxury fades, and classic barber traditions.
              </p>
              <p>
                Located in the heart of the West Loop, we've created a sanctuary for the modern gentleman. A place where the rush of the city fades away, replaced by the comforting hum of clippers, the scent of hot towels, and the quiet confidence of true craft.
              </p>
              <p>
                Our master barbers combine old-world techniques with contemporary styling to deliver precision cuts and timeless style that elevate your personal brand.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-8">
              <img src="/images/about.png" alt="Signature" className="h-12 opacity-50 grayscale contrast-200 brightness-200 mix-blend-screen" style={{ objectFit: 'none', objectPosition: '0 0' }} />
              <div className="text-sm">
                <p className="text-white font-serif font-bold">James Carter</p>
                <p className="text-primary tracking-wider text-xs">FOUNDER & MASTER BARBER</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
