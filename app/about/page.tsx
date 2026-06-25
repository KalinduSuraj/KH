import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionTitle from '@/components/SectionTitle';
import { Target, Eye, ShieldCheck, Truck, Cog, Headphones } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header Space */}
      <div className="h-24 bg-brand-black" />

      {/* Hero Header */}
      <section className="bg-brand-black py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
                <SectionTitle 
                    title="Setting the Standard for Commercial Kitchens"
                    subtitle="About Kitchen Hub"
                    light
                    align="left"
                />
                <p className="text-brand-white/70 text-lg leading-relaxed mb-8">
                    Founded in 2010, Kitchen Hub has grown to become the premier provider of industrial grade kitchen solutions in the region. We don't just sell equipment; we engineer efficiency.
                </p>
                <div className="flex gap-8">
                    <div>
                        <span className="text-3xl font-black text-brand-gold block">15y+</span>
                        <span className="text-xs text-brand-white/40 uppercase font-bold tracking-widest">Experience</span>
                    </div>
                    <div className="w-[1px] h-12 bg-white/10" />
                    <div>
                        <span className="text-3xl font-black text-brand-gold block">1200+</span>
                        <span className="text-xs text-brand-white/40 uppercase font-bold tracking-widest">Happy Clients</span>
                    </div>
                </div>
            </div>
            <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                    src="https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=1000&auto=format&fit=crop" 
                    alt="Our Showroom"
                    fill
                    className="object-cover"
                />
            </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-10 bg-zinc-50 rounded-[2rem] border border-zinc-100 relative overflow-hidden group hover:bg-brand-black transition-colors duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold opacity-10 rounded-bl-full group-hover:opacity-20 transition-opacity" />
                <Target size={48} className="text-brand-gold mb-6" />
                <h3 className="text-3xl font-black mb-4 group-hover:text-brand-white transition-colors">Our Mission</h3>
                <p className="text-zinc-600 group-hover:text-brand-white/70 transition-colors leading-relaxed">
                    To empower the hospitality and food industry by providing state-of-the-art kitchen technology that enhances productivity, ensures safety, and delivers exceptional results.
                </p>
            </div>
            <div className="p-10 bg-zinc-50 rounded-[2rem] border border-zinc-100 relative overflow-hidden group hover:bg-brand-black transition-colors duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold opacity-10 rounded-bl-full group-hover:opacity-20 transition-opacity" />
                <Eye size={48} className="text-brand-gold mb-6" />
                <h3 className="text-3xl font-black mb-4 group-hover:text-brand-white transition-colors">Our Vision</h3>
                <p className="text-zinc-600 group-hover:text-brand-white/70 transition-colors leading-relaxed">
                    To be the go-to partner for every commercial kitchen project in South Asia, recognized for our commitment to quality, innovation, and unparalleled after-sales support.
                </p>
            </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-brand-black text-brand-white px-6">
        <div className="max-w-7xl mx-auto">
            <SectionTitle 
                title="Why Professionals Choose Us"
                subtitle="The Difference"
                light
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { icon: ShieldCheck, title: 'Durability', desc: 'Equipment built to withstand the rigors of industrial use.' },
                    { icon: Truck, title: 'Fast Delivery', desc: 'Efficient logistics to get your equipment when you need it.' },
                    { icon: Cog, title: 'Full Service', desc: 'From design to installation and technical maintenance.' },
                    { icon: Headphones, title: '24/7 Support', desc: 'Our technical team is always a phone call away.' }
                ].map((item, i) => (
                    <div key={i} className="text-center p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-brand-gold/50 transition-colors group">
                        <div className="w-16 h-16 bg-brand-gold text-brand-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                            <item.icon size={32} />
                        </div>
                        <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                        <p className="text-brand-white/60 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative h-[600px] w-full rounded-[2rem] overflow-hidden shadow-2xl">
                 <Image 
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop" 
                    alt="Kitchen Installation"
                    fill
                    className="object-cover"
                 />
            </div>
            <div className="order-1 lg:order-2">
                <SectionTitle 
                    title="Comprehensive Solution for Every Business"
                    subtitle="Services"
                    align="left"
                />
                <div className="space-y-8">
                    {[
                        { title: 'Kitchen Planning & Design', desc: 'Our engineers create optimized layouts that maximize space and workflow efficiency.' },
                        { title: 'Equipment Supply', desc: 'We source the best technology from around the globe to match your specific needs.' },
                        { title: 'Professional Installation', desc: 'Certified technicians ensure every machine is set up correctly and safely.' },
                        { title: 'Annual Maintenance', desc: 'Pre-emptive servicing to keep your operations running smoothly without interruption.' }
                    ].map((s, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-gold text-brand-black flex items-center justify-center font-black">
                                {i + 1}
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">{s.title}</h4>
                                <p className="text-zinc-600 leading-relaxed">{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
