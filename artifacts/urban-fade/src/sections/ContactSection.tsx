import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactSection() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="contact" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary"></div>
            <span className="text-primary tracking-widest text-sm uppercase font-semibold">Get In Touch</span>
            <div className="h-px w-8 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-6">Visit Our Shop</h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info & Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="font-serif text-xl font-bold text-black mb-6 flex items-center gap-2">
                  <MapPin className="text-primary w-5 h-5" /> Location
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  845 W Randolph St<br />
                  Chicago, IL 60607<br />
                  United States
                </p>
              </div>
              
              <div>
                <h3 className="font-serif text-xl font-bold text-black mb-6 flex items-center gap-2">
                  <Clock className="text-primary w-5 h-5" /> Hours
                </h3>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex justify-between"><span>Mon - Fri</span> <span>9AM - 8PM</span></li>
                  <li className="flex justify-between"><span>Saturday</span> <span>9AM - 6PM</span></li>
                  <li className="flex justify-between"><span>Sunday</span> <span>10AM - 4PM</span></li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-black mb-6 flex items-center gap-2">
                  <Phone className="text-primary w-5 h-5" /> Contact
                </h3>
                <p className="text-gray-600 mb-1">+92 3037700868</p>
                <p className="text-primary font-medium text-sm">WhatsApp available</p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-black mb-6 flex items-center gap-2">
                  <Mail className="text-primary w-5 h-5" /> Email
                </h3>
                <p className="text-gray-600">info@urbanfadebarbershop.com</p>
              </div>
            </div>

            <div className="bg-[#f5f5f5] p-8 border border-gray-200">
              <h3 className="font-serif text-2xl font-bold text-black mb-6">Send a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" className="w-full bg-white border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                  <input type="email" placeholder="Your Email" className="w-full bg-white border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                </div>
                <input type="text" placeholder="Phone Number" className="w-full bg-white border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                <textarea placeholder="Your Message" rows={4} className="w-full bg-white border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
                <button className="w-full bg-black text-white font-semibold tracking-widest uppercase py-4 hover:bg-primary transition-colors duration-300">
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-full min-h-[400px] bg-gray-200"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d2970.123456789!2d-87.650123!3d41.884123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2cc5!2s845%20W%20Randolph%20St%2C%20Chicago%2C%20IL%2060607!5e0!3m2!1sen!2sus!4v1611234567890!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) contrast(1.2)' }} 
              allowFullScreen={false} 
              loading="lazy"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
