import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionTitle from '@/components/SectionTitle';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header Space */}
      <div className="h-24 bg-brand-black" />

      {/* Hero Header */}
      <section className="bg-brand-black py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <SectionTitle 
            title="Our Success Stories"
            subtitle="Portfolio"
            light
          />
          <p className="text-brand-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Take a look at some of our most prestigious commercial kitchen installations across hotels, restaurants, and industrial facilities.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-zinc-50 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
                <span className="text-4xl font-black text-brand-gold block">500+</span>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Projects Done</span>
            </div>
            <div className="text-center">
                <span className="text-4xl font-black text-brand-gold block">150+</span>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Hotel Kitchens</span>
            </div>
            <div className="text-center">
                <span className="text-4xl font-black text-brand-gold block">200+</span>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Bakery Setups</span>
            </div>
            <div className="text-center">
                <span className="text-4xl font-black text-brand-gold block">98%</span>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Success Rate</span>
            </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

       {/* Banner Section */}
       <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-brand-black rounded-[2rem] overflow-hidden relative p-12 md:p-20 text-center">
            <div className="absolute inset-0 opacity-40">
                <img 
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2000&auto=format&fit=crop" 
                    alt="Background" 
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-black text-brand-white mb-6 italic">Trust is the foundation of every kitchen we build.</h2>
                <button className="bg-brand-gold text-brand-black px-12 py-5 rounded-full font-black text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(251,191,36,0.2)]">
                    START YOUR PROJECT WITH US
                </button>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
