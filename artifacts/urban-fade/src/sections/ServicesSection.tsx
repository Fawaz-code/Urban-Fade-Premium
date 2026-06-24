import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { Scissors, Sparkles, Droplet, Clock, Wind, Star } from 'lucide-react';

const services = [
  {
    title: "Classic Haircut",
    duration: "45 min",
    price: "$25",
    description: "Tailored haircut featuring scissors or clippers, finished with a straight razor neck shave and premium styling.",
    icon: <Scissors className="w-6 h-6" />
  },
  {
    title: "Skin Fade",
    duration: "60 min",
    price: "$30",
    description: "Precision bald fade blending seamlessly into your desired length, requiring meticulous attention to detail.",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    title: "Beard Trim",
    duration: "30 min",
    price: "$18",
    description: "Expert shaping and line-up of your beard using clippers and trimmers, finished with nourishing beard oil.",
    icon: <Scissors className="w-6 h-6" />
  },
  {
    title: "Beard Sculpting",
    duration: "45 min",
    price: "$22",
    description: "Advanced beard detailing with a hot towel treatment and straight razor line-up for the sharpest possible finish.",
    icon: <Star className="w-6 h-6" />
  },
  {
    title: "Hot Towel Shave",
    duration: "40 min",
    price: "$20",
    description: "Traditional straight razor shave with essential oils, warm lather, and multiple hot towels for ultimate relaxation.",
    icon: <Droplet className="w-6 h-6" />
  },
  {
    title: "Hair Wash & Styling",
    duration: "30 min",
    price: "$15",
    description: "Invigorating scalp massage wash followed by professional blow-drying and styling with premium products.",
    icon: <Wind className="w-6 h-6" />
  },
  {
    title: "Kids Haircut",
    duration: "30 min",
    price: "$20",
    description: "Patient, professional grooming for young gentlemen (under 12), maintaining our high standards of style.",
    icon: <Clock className="w-6 h-6" />
  },
  {
    title: "Premium Grooming",
    duration: "120 min",
    price: "$55",
    description: "The ultimate package: Haircut, beard sculpting/shave, hair wash, facial massage, and styling. The VIP treatment.",
    icon: <Star className="w-6 h-6" />
  }
];

export default function ServicesSection() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="services" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary"></div>
            <span className="text-primary tracking-widest text-sm uppercase font-semibold">Our Expertise</span>
            <div className="h-px w-8 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-6">Masterful Grooming Services</h2>
          <p className="text-gray-600 text-lg">
            Every service is executed with precision, passion, and an unwavering commitment to excellence. Discover our range of premium treatments.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-[#FAFAFA] p-8 border border-gray-200 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full"
            >
              {/* Gold accent line */}
              <div className="absolute top-0 left-0 w-0 h-1 bg-primary transition-all duration-500 group-hover:w-full"></div>
              
              <div className="w-12 h-12 rounded-full bg-black text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-black transition-all duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-serif font-bold text-black mb-3">{service.title}</h3>
              
              <p className="text-gray-600 text-sm mb-6 flex-grow leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-200">
                <span className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {service.duration}
                </span>
                <span className="text-xl font-bold text-primary">{service.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://wa.me/923037700868?text=Hello%20Urban%20Fade%2C%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-black text-white font-semibold tracking-wide hover:bg-primary transition-colors duration-300"
          >
            BOOK YOUR SESSION
          </a>
        </div>
      </div>
    </section>
  );
}
