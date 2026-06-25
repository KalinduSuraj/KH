"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: {
    id: number;
    name: string;
    location: string;
    image: string;
    description: string;
    category: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-2xl aspect-[4/3]"
    >
      <Image
        src={project.image}
        alt={project.name}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent" />
      
      <div className="absolute top-6 left-6">
        <span className="bg-brand-gold/90 text-brand-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            {project.category}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8">
        <div className="flex items-center gap-2 text-brand-gold text-xs font-bold mb-2">
            <MapPin size={14} />
            {project.location}
        </div>
        <h3 className="text-2xl font-bold text-brand-white mb-2">{project.name}</h3>
        
        <div className="overflow-hidden h-0 group-hover:h-auto transition-all duration-500">
             <p className="text-brand-white/70 text-sm mb-4">{project.description}</p>
        </div>
        
        <button className="flex items-center gap-2 text-brand-white text-sm font-bold group-hover:text-brand-gold transition-colors">
            View Case Study
            <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-300" />
        </button>
      </div>
      
      <div className="absolute inset-0 border border-white/10 group-hover:border-brand-gold/30 transition-colors pointer-events-none" />
    </motion.div>
  );
}
