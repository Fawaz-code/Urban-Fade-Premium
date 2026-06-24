import React from 'react';
import { motion } from 'framer-motion';
import { useCountUp } from '@/hooks/useCountUp';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

export default function HeroSection() {
  const [statsRef, isStatsVisible] = useIntersectionObserver();
  
  const yearsExperience = useCountUp(10, 2000, isStatsVisible);
  const happyClients = useCountUp(5000, 2500, isStatsVisible);
  const rating = useCountUp(4, 1500, isStatsVisible); // Handling 4.9 specially in render
  const haircutsCompleted = useCountUp(15000, 3000, isStatsVisible);

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-bg.png" 
          alt="Luxury Barbershop Interior" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-[#111111]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary font-medium tracking-[0.2em] uppercase text-sm md:text-base mb-6"
          >
            Chicago's Premier Grooming Destination
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight mb-6"
          >
            Precision Cuts.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Timeless Style.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Experience world-class grooming, luxury fades, beard styling, and modern barber services designed for gentlemen who value excellence.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href="https://wa.me/923037700868?text=Hello%20Urban%20Fade%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-black font-semibold tracking-wide hover:bg-white transition-colors duration-300 text-center"
            >
              BOOK APPOINTMENT
            </a>
            <a 
              href="#services"
              className="w-full sm:w-auto px-8 py-4 border border-primary text-primary font-semibold tracking-wide hover:bg-primary/10 transition-colors duration-300 text-center"
            >
              EXPLORE SERVICES
            </a>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div 
          ref={statsRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isStatsVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 mt-20 pt-10 border-t border-white/10 max-w-5xl mx-auto"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-serif text-white mb-2">
              {yearsExperience.count}+
            </div>
            <div className="text-xs text-primary tracking-widest uppercase">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-serif text-white mb-2">
              {happyClients.count.toLocaleString()}+
            </div>
            <div className="text-xs text-primary tracking-widest uppercase">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-serif text-white mb-2">
              {isStatsVisible ? '4.9' : '0.0'}★
            </div>
            <div className="text-xs text-primary tracking-widest uppercase">Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-serif text-white mb-2">
              {haircutsCompleted.count.toLocaleString()}+
            </div>
            <div className="text-xs text-primary tracking-widest uppercase">Haircuts Completed</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
