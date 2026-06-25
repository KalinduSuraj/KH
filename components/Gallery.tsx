"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

const images = [
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1588673905007-8e65893325c8?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
];

export default function Gallery() {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 max-w-7xl mx-auto px-6">
      {images.map((img, index) => (
        <motion.div
           key={index}
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ delay: index * 0.1 }}
           className="relative overflow-hidden rounded-2xl group cursor-zoom-in"
        >
          <Image 
            src={img} 
            alt={`Installation ${index + 1}`} 
            width={800} 
            height={600}
            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-brand-gold/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
             <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-black transform scale-0 group-hover:scale-100 transition-transform duration-300">
                <span className="text-xl font-bold">+</span>
             </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
