import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { X, ZoomIn } from 'lucide-react';

const images = [
  { id: 1, src: "/images/gallery-1.png", title: "Luxury Fade", colSpan: "col-span-1 md:col-span-2", rowSpan: "row-span-2" },
  { id: 2, src: "/images/gallery-2.png", title: "Hot Towel Service", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 3, src: "/images/gallery-3.png", title: "Beard Sculpting", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 4, src: "/images/gallery-4.png", title: "Vintage Chair", colSpan: "col-span-1 md:col-span-2", rowSpan: "row-span-1" },
  { id: 5, src: "/images/hero-bg.png", title: "Shop Interior", colSpan: "col-span-1 md:col-span-2", rowSpan: "row-span-1" },
  { id: 6, src: "/images/about.png", title: "Precision Cut", colSpan: "col-span-1 md:col-span-2", rowSpan: "row-span-2" }
];

export default function GallerySection() {
  const [ref, isVisible] = useIntersectionObserver();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary"></div>
            <span className="text-primary tracking-widest text-sm uppercase font-semibold">The Portfolio</span>
            <div className="h-px w-8 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-6">Our Craft in Focus</h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group overflow-hidden cursor-pointer ${image.colSpan} ${image.rowSpan}`}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                <ZoomIn className="text-white w-10 h-10 transform scale-50 group-hover:scale-100 transition-transform duration-300" />
              </div>
              <img 
                src={image.src} 
                alt={image.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-serif text-lg">{image.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Expanded view"
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
