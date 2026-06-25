"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Star } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    category: string;
    price: string;
    image: string;
    description: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white dark:bg-zinc-900 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:shadow-2xl transition-all duration-500 flex flex-col h-full"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-brand-gold text-brand-black text-[10px] font-bold px-2 py-1 rounded-full uppercase">
          New Arrival
        </div>
        
        {/* Quick Actions */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-black hover:bg-brand-gold transition-colors">
            <Eye size={20} />
          </button>
          <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-black hover:bg-brand-gold transition-colors">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-2">
            <div className="flex text-brand-gold">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
            </div>
            <span className="text-[10px] text-zinc-400">(48 Reviews)</span>
        </div>
        <span className="text-brand-gold text-xs font-bold uppercase tracking-widest">{product.category}</span>
        <h3 className="text-xl font-bold mt-1 group-hover:text-brand-gold transition-colors">{product.name}</h3>
        <p className="text-zinc-500 text-sm mt-2 line-clamp-2 flex-grow">{product.description}</p>
        
        <div className="mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <span className="text-2xl font-black text-brand-gold">{product.price}</span>
          <button className="text-sm font-bold border-b-2 border-brand-gold hover:text-brand-gold transition-colors pb-1">
            Build Quote
          </button>
        </div>
      </div>
    </motion.div>
  );
}
