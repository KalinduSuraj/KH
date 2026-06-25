import Hero from '@/components/Hero';
import SectionTitle from '@/components/SectionTitle';
import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import ProjectCard from '@/components/ProjectCard';
import ReviewSlider from '@/components/ReviewSlider';
import Gallery from '@/components/Gallery';
import ContactForm from '@/components/ContactForm';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { projects } from '@/data/projects';
import { CheckCircle2, Award, Clock, Wrench, MapPin, Phone, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* About Overview Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=1000&auto=format&fit=crop" 
                alt="Kitchen Hub Team" 
                width={600} 
                height={700}
                className="w-full object-cover h-[500px]"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-gold p-8 rounded-2xl shadow-xl z-20 hidden md:block">
              <span className="text-5xl font-black text-brand-black block">15+</span>
              <span className="text-sm font-bold text-brand-black uppercase tracking-widest">Years of Excellence</span>
            </div>
            <div className="absolute top-10 -left-10 w-full h-full border-2 border-brand-gold rounded-2xl -z-10" />
          </div>

          <div>
            <SectionTitle 
              title="Excellence in Commercial Kitchen Engineering"
              subtitle="Our Story"
              align="left"
            />
            <p className="text-zinc-600 mb-8 leading-relaxed text-lg">
              Kitchen Hub is Sri Lanka's leading supplier of premium commercial kitchen equipment. From luxury hotels to artisanal bakeries, we provide end-to-end solutions that combine innovation, durability, and performance.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {[
                { icon: CheckCircle2, text: 'Quality Equipment' },
                { icon: Wrench, text: 'Expert Installation' },
                { icon: Award, text: 'Industry Leading Warranty' },
                { icon: Clock, text: '24/7 Support Service' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                    <item.icon size={16} />
                  </div>
                  <span className="font-bold text-zinc-800">{item.text}</span>
                </div>
              ))}
            </div>
            
            <Link 
              href="/about" 
              className="inline-flex items-center gap-2 font-black text-brand-black border-b-2 border-brand-gold pb-1 hover:text-brand-gold transition-colors"
            >
              LEARN MORE ABOUT US
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-24 bg-zinc-50 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Explore Solutions by Category"
            subtitle="What we offer"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <SectionTitle 
              title="Featured Equipment"
              subtitle="Best Sellers"
              align="left"
              className="mb-0"
            />
            <Link 
              href="/products" 
              className="bg-brand-black text-brand-white px-6 py-3 rounded-md font-bold mt-6 md:mt-0 hover:bg-brand-gold hover:text-brand-black transition-colors"
            >
              View All Products
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-brand-black text-brand-white px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Our Completed Projects"
            subtitle="Success Stories"
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.slice(0, 4).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="text-center mt-16">
            <Link 
                href="/projects" 
                className="inline-flex items-center gap-2 border-2 border-brand-gold text-brand-gold px-10 py-4 rounded-full font-bold hover:bg-brand-gold hover:text-brand-black transition-all"
            >
                View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewSlider />

      {/* Gallery Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Installation Gallery"
            subtitle="Visual Inspiration"
          />
          <Gallery />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-zinc-50 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <SectionTitle 
              title="Ready to Start Your Project?"
              subtitle="Contact Us"
              align="left"
            />
            <p className="text-zinc-600 mb-10 text-lg">
              Whether you're starting a new restaurant or upgrading your hotel kitchen, our experts are here to help you choose the right equipment.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start p-6 bg-white rounded-xl shadow-sm border border-zinc-100">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Call Us Directly</h4>
                  <p className="text-zinc-500">+94 11 234 5678</p>
                  <p className="text-zinc-500">+94 77 987 6543</p>
                </div>
              </div>
              <div className="flex gap-4 items-start p-6 bg-white rounded-xl shadow-sm border border-zinc-100">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email Support</h4>
                  <p className="text-zinc-500">info@kitchenhub.lk</p>
                  <p className="text-zinc-500">sales@kitchenhub.lk</p>
                </div>
              </div>
              <div className="flex gap-4 items-start p-6 bg-white rounded-xl shadow-sm border border-zinc-100">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Visit Showroom</h4>
                  <p className="text-zinc-500">123 Industrial Zone, Colombo 03, Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-zinc-100">
            <h3 className="text-2xl font-bold mb-8 italic">Request a Custom Quote</h3>
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
