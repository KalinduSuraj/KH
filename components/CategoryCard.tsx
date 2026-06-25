"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChefHat, Flame, IceCream, Table, Beef, Utensils } from 'lucide-react';

const iconMap = {
  ChefHat,
  Flame,
  IceCream,
  Table,
  Beef,
  Utensils
};

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    description: string;
    iconName: string;
    image: string;
  };
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const Icon = iconMap[category.iconName as keyof typeof iconMap] || ChefHat;
  
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-2xl bg-brand-black aspect-[4/5] sm:aspect-square"
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        className="object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <div className="w-12 h-12 bg-brand-gold rounded-xl flex items-center justify-center text-brand-black mb-4 group-hover:scale-110 transition-transform duration-500">
          <Icon size={24} />
        </div>
        
        <h3 className="text-2xl font-bold text-brand-white mb-2">{category.name}</h3>
        <p className="text-brand-white/70 text-sm line-clamp-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          {category.description}
        </p>
        
        <Link 
          href={`/products?category=${category.id}`} 
          className="mt-4 text-brand-gold font-bold text-sm flex items-center gap-2"
        >
          Explore Collection
          <span className="w-6 h-[1px] bg-brand-gold" />
        </Link>
      </div>
      
      <div className="absolute top-0 left-0 w-full h-full border-2 border-brand-gold/0 group-hover:border-brand-gold/40 transition-colors duration-500 pointer-events-none rounded-2xl" />
    </motion.div>
  );
}
