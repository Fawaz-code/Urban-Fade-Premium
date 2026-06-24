import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/sections/HeroSection';
import AboutSection from '@/sections/AboutSection';
import ServicesSection from '@/sections/ServicesSection';
import TeamSection from '@/sections/TeamSection';
import GallerySection from '@/sections/GallerySection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import PricingSection from '@/sections/PricingSection';
import BookingSection from '@/sections/BookingSection';
import ContactSection from '@/sections/ContactSection';
import FooterSection from '@/sections/FooterSection';
import WhatsAppButton from '@/components/WhatsAppButton';
import FadeAI from '@/components/FadeAI';

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-primary-foreground dark">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TeamSection />
        <GallerySection />
        <TestimonialsSection />
        <PricingSection />
        <BookingSection />
        <ContactSection />
      </main>
      <FooterSection />
      
      {/* Floating Elements */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
        <FadeAI />
        <WhatsAppButton />
      </div>
    </div>
  );
}
