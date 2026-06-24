import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { Calendar } from 'lucide-react';

export default function BookingSection() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section className="py-24 relative overflow-hidden bg-black">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/40 via-transparent to-transparent"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-[#111111] border border-primary/20 p-10 md:p-16 text-center shadow-[0_0_50px_rgba(212,175,55,0.1)] relative overflow-hidden"
        >
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary"></div>

          <Calendar className="w-16 h-16 text-primary mx-auto mb-8 opacity-80" />
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Ready for the Urban Fade Experience?
          </h2>
          
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Book your appointment today and elevate your style. Our master barbers are ready to deliver precision craft and unmatched service.
          </p>
          
          <a 
            href="https://wa.me/923037700868?text=Hello%20Urban%20Fade%2C%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-black font-bold tracking-widest uppercase hover:bg-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transform hover:-translate-y-1"
          >
            Book Your Appointment
          </a>
          
          <p className="mt-6 text-sm text-gray-500 uppercase tracking-widest">
            Fast response via WhatsApp
          </p>
        </motion.div>
      </div>
    </section>
  );
}
