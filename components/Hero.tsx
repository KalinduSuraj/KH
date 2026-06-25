"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2000&auto=format&fit=crop"
          alt="Professional Commercial Kitchen"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/20 border border-brand-gold/30 text-brand-gold text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold"></span>
            </span>
            Premium Equipment Supplier
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-brand-white leading-tight mb-6">
            Professional Commercial <br/>
            <span className="text-brand-gold">Kitchen Solutions</span>
          </h1>
          
          <p className="text-lg md:text-xl text-brand-white/70 mb-8 max-w-xl leading-relaxed">
            Supplying premium kitchen equipment for hotels, restaurants, bakeries, cafes and industrial food businesses across the nation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/products"
              className="bg-brand-gold text-brand-black px-8 py-4 rounded-md font-bold text-lg flex items-center justify-center gap-2 hover:bg-brand-white transition-all group shadow-[0_0_20px_rgba(251,191,36,0.3)]"
            >
              View Products
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="bg-transparent text-brand-white border border-brand-white/20 px-8 py-4 rounded-md font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="hidden lg:flex justify-center relative"
        >
            <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 rounded-full border-2 border-brand-gold/50 animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-4 rounded-full border border-white/20 animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-brand-gold">
                    <Image 
                        src="https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=800&auto=format&fit=crop"
                        alt="Featured Product"
                        fill
                        className="object-cover"
                    />
                </div>
                
                <button className="absolute bottom-4 right-4 w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center text-brand-black shadow-xl hover:scale-110 transition-transform animate-bounce">
                    <Play fill="currentColor" size={24} />
                </button>
            </div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-brand-white/40 text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
}
