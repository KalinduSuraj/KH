"use client";

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionTitle from '@/components/SectionTitle';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { Search, Filter, X } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
  'All',
  'Bakery Equipment',
  'Cooking Equipment',
  'Refrigeration Equipment',
  'Stainless Steel Equipment',
  'Food Processing Equipment'
];

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header Space */}
      <div className="h-24 bg-brand-black" />

      {/* Hero Header */}
      <section className="bg-brand-black py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <SectionTitle 
            title="Premium Equipment Catalog"
            subtitle="Our Products"
            light
          />
          <p className="text-brand-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Discover a wide range of industrial kitchen solutions designed for performance, durability, and commercial scale production.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-20 z-30 bg-white/80 backdrop-blur-md border-b border-zinc-200 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 items-center justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-zinc-100 border-none rounded-full focus:ring-2 focus:ring-brand-gold transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-brand-black"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-brand-gold text-brand-black shadow-lg shadow-brand-gold/20'
                    : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-zinc-400">No products found matching your criteria.</h3>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="mt-6 text-brand-gold font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-gold text-brand-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-black mb-6">Need a Custom Solution?</h2>
            <p className="text-xl mb-8 font-medium">
                Our experts can help you design and equip your entire kitchen from scratch. Let's build your dream business together.
            </p>
            <button className="bg-brand-black text-brand-white px-10 py-4 rounded-full font-black text-lg hover:bg-white hover:text-brand-black transition-all">
                GET A FREE CONSULTATION
            </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
