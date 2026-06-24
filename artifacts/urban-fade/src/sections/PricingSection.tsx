import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const pricingData = [
  { name: "Classic Haircut", price: "$25", desc: "Consultation, cut, wash, styling" },
  { name: "Skin Fade", price: "$30", desc: "Zero fade, precise blending, styling" },
  { name: "Beard Trim", price: "$18", desc: "Shape up, line up, beard oil" },
  { name: "Hot Towel Shave", price: "$20", desc: "Straight razor, hot towels, massage" },
  { name: "Kids Haircut", price: "$20", desc: "Under 12 years old, classic styling" },
  { name: "Premium Grooming", price: "$55", desc: "Haircut, shave, facial, full treatment" }
];

export default function PricingSection() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="pricing" className="py-24 md:py-32 bg-[#FAFAFA]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-primary"></div>
                <span className="text-primary tracking-widest text-sm uppercase font-semibold">Investment</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-6">Transparent Pricing</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We believe in straightforward pricing for premium services. No hidden fees, just masterful grooming tailored to your distinct style.
              </p>
              <a 
                href="https://wa.me/923037700868?text=Hello%20Urban%20Fade%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 bg-primary text-black font-semibold tracking-wide hover:bg-black hover:text-white transition-colors duration-300"
              >
                BOOK APPOINTMENT
              </a>
            </div>
          </div>

          <div ref={ref} className="lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pricingData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="flex justify-between items-end border-b border-gray-100 pb-4 mb-4 group-hover:border-primary/50 transition-colors">
                    <h3 className="text-xl font-serif font-bold text-black">{item.name}</h3>
                    <span className="text-2xl font-bold text-primary">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
