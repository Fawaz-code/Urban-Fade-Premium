import React from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const team = [
  {
    name: "James Carter",
    role: "Master Barber",
    experience: "12 Years Experience",
    image: "/images/team-1.png",
    skills: ["Classic Cuts", "Hot Towel Shave", "Scissor Work"]
  },
  {
    name: "Michael Brooks",
    role: "Fade Specialist",
    experience: "9 Years Experience",
    image: "/images/team-2.png",
    skills: ["Skin Fades", "Line Ups", "Modern Styling"]
  },
  {
    name: "Daniel Smith",
    role: "Beard Expert",
    experience: "8 Years Experience",
    image: "/images/team-3.png",
    skills: ["Beard Sculpting", "Straight Razor", "Trims"]
  },
  {
    name: "Ethan Walker",
    role: "Senior Stylist",
    experience: "10 Years Experience",
    image: "/images/team-4.png",
    skills: ["Textured Crops", "Long Hair", "Consultation"]
  }
];

export default function TeamSection() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="team" className="py-24 md:py-32 bg-[#111111] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary"></div>
            <span className="text-primary tracking-widest text-sm uppercase font-semibold">The Masters</span>
            <div className="h-px w-8 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Our Elite Craftsmen</h2>
          <p className="text-gray-400 text-lg">
            Meet the artists behind the chairs. Our team of master barbers brings decades of combined experience, unmatched precision, and a passion for classic grooming.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative overflow-hidden bg-black"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                
                {/* Social links reveal on hover */}
                <div className="absolute top-4 right-4 z-20 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                  <a href="#" className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center hover:bg-white transition-colors"><Instagram className="w-4 h-4" /></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center hover:bg-white transition-colors"><Twitter className="w-4 h-4" /></a>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-primary text-sm font-semibold tracking-wider mb-1">{member.role}</p>
                <h3 className="text-2xl font-serif font-bold text-white mb-2">{member.name}</h3>
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-4">{member.experience}</p>
                
                <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {member.skills.map((skill, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider px-2 py-1 border border-white/20 text-white/80">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
