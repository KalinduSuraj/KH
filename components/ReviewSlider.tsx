"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import Image from 'next/image';
import { reviews, overallRating } from '@/data/reviews';

export default function ReviewSlider() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <div className="bg-brand-black py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
          {/* Rating Summary */}
          <div className="text-center lg:text-left">
            <h2 className="text-4xl font-extrabold text-brand-white mb-4">What Our Clients Say</h2>
            <div className="flex flex-col items-center lg:items-start gap-4">
              <div className="flex items-center gap-4">
                <span className="text-6xl font-black text-brand-gold">{overallRating.score}</span>
                <div>
                   <div className="flex text-brand-gold mb-1">
                      {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                   </div>
                   <p className="text-brand-white/60 text-sm">Based on {overallRating.totalReviews}+ reviews</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                 <Image 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png" 
                    alt="Google" 
                    width={20} 
                    height={20} 
                 />
                 <span className="text-brand-white/80 text-sm font-medium">Verified Reviews</span>
              </div>
            </div>
          </div>

          {/* Testimonial Box */}
          <div className="lg:col-span-2 relative">
            <div className="absolute -top-10 -left-10 text-brand-gold opacity-10">
              <Quote size={120} fill="currentColor" />
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-3xl relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex text-brand-gold mb-6">
                    {[...Array(Math.floor(reviews[current].rating))].map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl text-brand-white italic leading-relaxed mb-8">
                    "{reviews[current].text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-brand-gold">
                      <Image 
                        src={reviews[current].image} 
                        alt={reviews[current].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-brand-white">{reviews[current].name}</h4>
                      <p className="text-brand-gold text-sm uppercase tracking-widest font-bold">{reviews[current].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              
              <div className="flex gap-4 mt-12 justify-center md:justify-end">
                <button 
                  onClick={prev}
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-brand-white hover:bg-brand-gold hover:text-brand-black transition-all"
                >
                  <ChevronLeft />
                </button>
                <button 
                  onClick={next}
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-brand-white hover:bg-brand-gold hover:text-brand-black transition-all"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
