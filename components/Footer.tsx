import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-brand-white pt-16 pb-8 border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="relative w-8 h-8 rounded bg-brand-gold overflow-hidden">
               <Image src="/logo.png" alt="Logo" fill className="object-contain p-1" />
            </div>
            <span className="text-xl font-bold tracking-tighter">
              KITCHEN<span className="text-brand-gold">HUB</span>
            </span>
          </Link>
          <p className="text-brand-white/60 mb-6 leading-relaxed">
            Supplying premium industrial kitchen solutions for the hospitality and food industry in Sri Lanka since 2010.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-black transition-colors">
              <FacebookIcon size={18} />
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-black transition-colors">
              <InstagramIcon size={18} />
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-black transition-colors">
              <LinkedinIcon size={18} />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-brand-gold">Quick Links</h4>
          <ul className="space-y-4 text-brand-white/70">
            <li><Link href="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
            <li><Link href="/products" className="hover:text-brand-gold transition-colors">All Products</Link></li>
            <li><Link href="/projects" className="hover:text-brand-gold transition-colors">Projects</Link></li>
            <li><Link href="/about" className="hover:text-brand-gold transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-brand-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-brand-gold">Categories</h4>
          <ul className="space-y-4 text-brand-white/70">
            <li><Link href="/products?cat=bakery" className="hover:text-brand-gold transition-colors">Bakery Equipment</Link></li>
            <li><Link href="/products?cat=cooking" className="hover:text-brand-gold transition-colors">Cooking Ranges</Link></li>
            <li><Link href="/products?cat=refrigeration" className="hover:text-brand-gold transition-colors">Refrigeration</Link></li>
            <li><Link href="/products?cat=stainless" className="hover:text-brand-gold transition-colors">Stainless Steel</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-brand-gold">Get in Touch</h4>
          <ul className="space-y-4 text-brand-white/70">
            <li className="flex gap-3 items-start">
              <MapPin className="text-brand-gold shrink-0" size={20} />
              <span>123 Industrial Zone, Colombo 03, Sri Lanka</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="text-brand-gold shrink-0" size={20} />
              <span>+94 11 234 5678</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="text-brand-gold shrink-0" size={20} />
              <span>info@kitchenhub.lk</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-brand-white/40 text-sm">
        <p suppressHydrationWarning>© {new Date().getFullYear()} Kitchen Hub. All Rights Reserved.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-brand-gold">Privacy Policy</Link>
          <Link href="#" className="hover:text-brand-gold">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
