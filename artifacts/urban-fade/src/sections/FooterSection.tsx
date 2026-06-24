import React from 'react';
import { Instagram, Facebook, Twitter, Youtube, ArrowRight } from 'lucide-react';

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-primary tracking-wider mb-6">
              URBAN FADE
            </h2>
            <p className="text-gray-400 mb-6 font-light leading-relaxed">
              Precision Cuts. Timeless Style. Chicago's premier destination for gentlemen who demand excellence in their grooming.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:text-black transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:text-black transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:text-black transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:text-black transition-all duration-300">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-6">Explore</h3>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3 text-primary" /> About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3 text-primary" /> Services</a></li>
              <li><a href="#team" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3 text-primary" /> Master Barbers</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3 text-primary" /> Gallery</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3 text-primary" /> Pricing</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-6">Services</h3>
            <ul className="space-y-4 text-gray-400">
              <li>Classic Haircut</li>
              <li>Skin Fade</li>
              <li>Beard Sculpting</li>
              <li>Hot Towel Shave</li>
              <li>Premium Grooming Package</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-6">Newsletter</h3>
            <p className="text-gray-400 mb-4 font-light">Subscribe to receive updates, access to exclusive deals, and grooming tips.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-[#111111] border border-white/20 text-white px-4 py-3 pr-12 focus:outline-none focus:border-primary transition-colors"
              />
              <button className="absolute right-0 top-0 bottom-0 px-4 text-primary hover:text-white transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Urban Fade Barbershop. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
