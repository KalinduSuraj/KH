import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionTitle from '@/components/SectionTitle';
import ContactForm from '@/components/ContactForm';
import { MapPin, Phone, Mail } from 'lucide-react';
import Image from 'next/image';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header Space */}
      <div className="h-24 bg-brand-black" />

      {/* Hero Header */}
      <section className="bg-brand-black py-24 px-6 text-center">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Let's Build Your Dream Kitchen"
            subtitle="Contact Us"
            light
          />
          <p className="text-brand-white/60 max-w-2xl mx-auto text-lg">
            Have a question or ready to start a project? Reach out to us today. Our experts are ready to assist you.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Details */}
            <div className="lg:col-span-1 space-y-8">
                <div className="bg-zinc-50 p-8 rounded-3xl border border-zinc-100">
                    <h3 className="text-2xl font-black mb-8 italic">Office Info</h3>
                    <div className="space-y-6">
                        <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg">Our Location</h4>
                                <p className="text-zinc-500">123 Industrial Zone, Colombo 03, Sri Lanka</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg">Call Us</h4>
                                <p className="text-zinc-500">+94 11 234 5678</p>
                                <p className="text-zinc-500">+94 77 987 6543</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold shrink-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg">Email Us</h4>
                                <p className="text-zinc-500">info@kitchenhub.lk</p>
                                <p className="text-zinc-500">sales@kitchenhub.lk</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-brand-black p-8 rounded-3xl text-brand-white">
                    <h3 className="text-2xl font-black mb-6 italic text-brand-gold">Business Hours</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center pb-4 border-b border-white/10">
                            <span className="text-white/60">Monday - Friday</span>
                            <span className="font-bold">8:00 AM - 6:00 PM</span>
                        </div>
                        <div className="flex justify-between items-center pb-4 border-b border-white/10">
                            <span className="text-white/60">Saturday</span>
                            <span className="font-bold">9:00 AM - 2:00 PM</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-white/60">Sunday</span>
                            <span className="text-brand-gold font-bold">Closed</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-zinc-100">
                <h3 className="text-3xl font-black mb-8 italic">Send a Message</h3>
                <ContactForm />
            </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[500px] w-full bg-zinc-200">
          <div className="w-full h-full relative">
              <Image 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" 
                alt="Map Placeholder" 
                fill 
                className="object-cover opacity-50 grayscale"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3">
                      <div className="w-4 h-4 bg-brand-gold rounded-full animate-ping" />
                      <span className="font-black text-brand-black tracking-widest uppercase text-sm">Find us in Colombo</span>
                  </div>
              </div>
          </div>
      </section>

      <Footer />
    </main>
  );
}
