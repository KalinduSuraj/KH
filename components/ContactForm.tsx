"use client";

import { motion } from 'framer-motion';

export default function ContactForm() {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold uppercase tracking-widest text-brand-black dark:text-brand-white mb-2">Full Name</label>
          <input
            type="text"
            className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all"
            placeholder="John Doe"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-bold uppercase tracking-widest text-brand-black dark:text-brand-white mb-2">Email Address</label>
          <input
            type="email"
            className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all"
            placeholder="john@example.com"
            required
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-bold uppercase tracking-widest text-brand-black dark:text-brand-white mb-2">Phone Number</label>
        <input
          type="tel"
          className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all"
          placeholder="+94 77 123 4567"
        />
      </div>
      
      <div>
        <label className="block text-sm font-bold uppercase tracking-widest text-brand-black dark:text-brand-white mb-2">Message</label>
        <textarea
          rows={5}
          className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all resize-none"
          placeholder="Tell us about your project requirements..."
          required
        ></textarea>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="w-full bg-brand-gold text-brand-black font-black py-4 rounded-lg shadow-lg shadow-brand-gold/20 hover:bg-brand-black hover:text-brand-gold transition-colors text-lg"
      >
        SEND MESSAGE
      </motion.button>
    </form>
  );
}
