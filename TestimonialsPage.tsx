import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { ScrollReveal } from '../components/ScrollReveal';
import { projects } from '../data/siteData';

const categories = ['All', 'Residential', 'Kitchen', 'Bedroom', 'Living Room', 'Office', 'Commercial'];

export function PortfolioPage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <div>
      <section className="relative pt-36 pb-24 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-gold-light/80 text-[11px] font-bold tracking-[0.25em] uppercase mb-5 glass rounded-full px-4 py-2"><span className="w-1.5 h-1.5 rounded-full bg-gold" /> Our Portfolio</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] mb-6">Our Design <span className="italic font-elegant font-normal text-gold-light">Portfolio</span></h1>
            <p className="text-white/75 text-lg leading-relaxed max-w-2xl">Explore our curated collection of interior design projects showcasing luxury residences, modern offices, and premium commercial spaces.</p>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-off-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap gap-2 justify-center mb-14">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} className={`px-5 py-2.5 text-[11px] font-bold tracking-[0.1em] uppercase rounded-full transition-all duration-400 cursor-pointer ${active === cat ? 'bg-charcoal text-white shadow-[0_4px_16px_rgba(0,0,0,0.12)]' : 'bg-white text-charcoal-light hover:text-charcoal border border-black/[0.06] hover:border-black/10'}`}>{cat}</button>
            ))}
          </div>
          {filtered.length === 0 ? (
            <div className="text-center py-24"><p className="text-charcoal-light text-lg font-display">No projects found in this category.</p></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((project, index) => (
                <ScrollReveal key={project.id} delay={index * 70}>
                  <Link to={`/portfolio/${project.slug}`} className="group bg-white rounded-xl overflow-hidden card-luxury border border-black/[0.03]">
                    <div className="img-zoom aspect-[4/3] relative">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      <div className="absolute bottom-5 left-5 right-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <span className="inline-flex items-center gap-1.5 text-gold-light text-xs font-semibold tracking-wider uppercase">View Details <ArrowRight className="w-3 h-3" /></span>
                      </div>
                    </div>
                    <div className="p-5">
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gold bg-gold/8 px-2.5 py-1 rounded-full">{project.category}</span>
                      <h3 className="font-display text-lg font-semibold text-charcoal group-hover:text-gold transition-colors mt-3 leading-snug">{project.title}</h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[12px] text-charcoal-light">{project.location}</span>
                        <span className="text-[11px] text-charcoal-light/70">{project.area}</span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="max-w-3xl mx-auto text-center px-5 relative">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-6">Love What You See?</h2>
            <p className="text-white/70 text-lg mb-10 leading-relaxed">Let's create something beautiful together. Start your project with a free consultation.</p>
            <Button to="/book-consultation" variant="secondary" size="lg">Start Your Project</Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
