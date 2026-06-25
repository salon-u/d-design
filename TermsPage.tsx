import { Link } from 'react-router-dom';
import { ArrowRight, Star, CheckCircle, ChevronRight, Sparkles, Award, Clock3, ThumbsUp } from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import { DynamicIcon } from '../components/DynamicIcon';
import { services, projects, testimonials, whyChooseUs, processSteps } from '../data/siteData';

export function HomePage() {
  return (
    <div>
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920" alt="Luxury living room interior" className="w-full h-full object-cover animate-kenburns" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        </div>
        {/* side decorative lines */}
        <div className="absolute top-0 left-[7%] w-px h-full bg-gradient-to-b from-transparent via-white/[0.06] to-transparent hidden lg:block" />
        <div className="absolute top-0 left-[7%] ml-[1px] w-px h-1/3 bg-gradient-to-b from-gold/30 to-transparent hidden lg:block" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-20 w-full">
          <div className="max-w-3xl">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 text-gold-light text-[11px] font-bold tracking-[0.3em] uppercase mb-8 glass rounded-full px-5 py-2.5">
                <Sparkles className="w-3.5 h-3.5" />
                Premium Interior Design Studio
              </span>
            </div>
            <h1 className="font-display text-[2.5rem] sm:text-[3.2rem] md:text-[3.8rem] lg:text-[4.5rem] font-bold text-white leading-[1.08] mb-7 animate-fade-in-up tracking-[-0.02em]">
              Transforming Spaces<br />Into{' '}
              <span className="text-gold-gradient italic font-elegant font-normal text-[1.1em]">Timeless</span>{' '}
              <br className="hidden sm:block" />Experiences
            </h1>
            <p className="text-[1.02rem] md:text-lg text-white/80 leading-[1.8] mb-10 max-w-lg animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              We design elegant, functional, and personalized interiors for homes, offices, and commercial spaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: '350ms' }}>
              <Button to="/book-consultation" variant="secondary" size="lg">Book Free Consultation</Button>
              <Button to="/portfolio" variant="white" size="lg">View Portfolio <ArrowRight className="w-4 h-4" /></Button>
            </div>
          </div>

          {/* stats strip — glass card */}
          <div className="mt-16 animate-fade-in-up" style={{ animationDelay: '550ms' }}>
            <div className="inline-flex items-center gap-0 glass rounded-2xl p-1 pr-6">
              {[
                { icon: Award, val: '500+', label: 'Projects' },
                { icon: Clock3, val: '12+', label: 'Years' },
                { icon: ThumbsUp, val: '4.9', label: 'Rating' },
              ].map((s, i) => (
                <div key={s.label} className={`flex items-center gap-3 px-5 py-3.5 ${i > 0 ? 'border-l border-white/10' : ''}`}>
                  <div className="w-9 h-9 rounded-lg bg-gold/15 flex items-center justify-center shrink-0 hidden sm:flex">
                    <s.icon className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <div className="font-display text-xl md:text-2xl font-bold text-white stat-number leading-none">{s.val}</div>
                    <div className="text-white/55 text-[10px] font-semibold tracking-[0.15em] uppercase mt-0.5">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="w-5 h-9 border border-white/20 rounded-full flex justify-center pt-2">
            <div className="w-0.5 h-2.5 bg-white/40 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ═══════════════ BRANDS ═══════════════ */}
      <section className="py-6 bg-ivory border-y border-gold/[0.06]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-charcoal-light/50">As seen in</span>
          {['AD India', 'Houzz', 'Beautiful Homes', 'Architectural Digest', 'Elle Decor'].map(t => (
            <span key={t} className="font-display text-sm md:text-base font-medium text-charcoal-light/30 tracking-wide">{t}</span>
          ))}
        </div>
      </section>

      {/* ═══════════════ SERVICES ═══════════════ */}
      <section className="py-24 md:py-32 bg-off-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading label="What We Do" title="Our Design Services" subtitle="From concept to completion, we offer comprehensive interior design services tailored to your vision and lifestyle." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.slice(0, 8).map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 60}>
                <Link to={`/services/${service.slug}`} className="group bg-white rounded-xl overflow-hidden card-luxury card-gold-border h-full flex flex-col border border-black/[0.04]">
                  <div className="img-zoom aspect-[4/3] relative">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-3 left-3 w-9 h-9 glass-light rounded-lg flex items-center justify-center">
                      <DynamicIcon name={service.icon} className="w-4 h-4 text-gold" />
                    </div>
                    <div className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 shadow-lg">
                      <ArrowRight className="w-3.5 h-3.5 text-gold" />
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-display text-[1rem] font-semibold text-charcoal group-hover:text-gold transition-colors duration-300 mb-1.5 leading-snug">{service.title}</h3>
                    <p className="text-[12.5px] text-charcoal-light leading-relaxed flex-1 line-clamp-2">{service.shortDesc}</p>
                    <div className="mt-3 pt-3 border-t border-black/[0.04]">
                      <span className="text-[11px] font-semibold text-gold">From {service.startingPrice}</span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={200}>
            <div className="text-center mt-14">
              <Button to="/services" variant="outline" size="md">View All Services <ArrowRight className="w-3.5 h-3.5" /></Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════ ABOUT ═══════════════ */}
      <section className="py-24 md:py-32 bg-cream relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, var(--color-charcoal) 1px, transparent 0)', backgroundSize: '48px 48px' }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <ScrollReveal animation="slide-left">
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.12)]">
                  <img src="https://images.pexels.com/photos/4977460/pexels-photo-4977460.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=640" alt="Aurea Interiors design team" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-5 -right-5 md:-right-8 glass-dark text-white px-6 py-4 rounded-xl shadow-2xl hidden md:flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <Award className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold text-gold leading-none">12+</div>
                    <div className="text-[10px] font-semibold tracking-[0.15em] uppercase text-white/60 mt-1">Years of Excellence</div>
                  </div>
                </div>
                <div className="absolute -top-4 -left-4 w-16 h-16 border border-gold/20 rounded-xl hidden md:block" />
              </div>
            </ScrollReveal>
            <ScrollReveal animation="slide-right">
              <div>
                <span className="inline-block text-[11px] font-bold tracking-[0.25em] uppercase text-gold mb-4 px-4 py-1.5 rounded-full border border-gold/15 bg-gold/5">About Us</span>
                <h2 className="font-display text-3xl md:text-4xl lg:text-[2.5rem] font-semibold text-charcoal leading-[1.15] mb-6 line-decoration">Designing Spaces That Tell Your Story</h2>
                <p className="text-charcoal-light leading-[1.85] mb-4 text-[1rem]">
                  We create interiors that combine beauty, comfort, functionality, and lifestyle. Every space is designed with meticulous attention to detail.
                </p>
                <p className="text-charcoal-light/80 leading-[1.85] mb-8 text-[0.93rem]">
                  Founded in 2012, Aurea Interiors has grown into one of Bangalore's most trusted design studios with 25+ professionals and 500+ completed projects.
                </p>
                <div className="grid grid-cols-2 gap-x-5 gap-y-3 mb-9">
                  {['Award-Winning Designs', 'Certified Professionals', 'Eco-Friendly Materials', 'Client-First Approach'].map(item => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                      <span className="text-[13px] font-medium text-charcoal">{item}</span>
                    </div>
                  ))}
                </div>
                <Button to="/about" variant="primary" size="md">Learn More <ArrowRight className="w-3.5 h-3.5" /></Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ PORTFOLIO ═══════════════ */}
      <section className="py-24 md:py-32 bg-off-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading label="Our Work" title="Featured Projects" subtitle="Explore our curated collection of completed projects showcasing our design philosophy." />

          {/* Featured project — full width */}
          <ScrollReveal>
            <Link to={`/portfolio/${projects[0].slug}`} className="group block rounded-2xl overflow-hidden card-luxury mb-5 border border-black/[0.04] relative">
              <div className="img-zoom aspect-[21/9] md:aspect-[3/1]">
                <img src={projects[0].image} alt={projects[0].title} className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-end md:items-center p-8 md:p-12">
                <div className="max-w-lg">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gold-light glass px-3 py-1 rounded-full">{projects[0].category}</span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white mt-3 leading-snug">{projects[0].title}</h3>
                  <p className="text-white/70 text-sm mt-2 hidden md:block">{projects[0].description}</p>
                  <div className="flex items-center gap-4 mt-4 text-white/60 text-xs">
                    <span>{projects[0].location}</span><span>•</span><span>{projects[0].area}</span><span>•</span><span>{projects[0].budget}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-gold-light text-xs font-semibold tracking-wider uppercase mt-5 group-hover:gap-3 transition-all">
                    View Project <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Remaining grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.slice(1, 7).map((project, index) => (
              <ScrollReveal key={project.id} delay={index * 70}>
                <Link to={`/portfolio/${project.slug}`} className="group bg-white rounded-xl overflow-hidden card-luxury card-gold-border border border-black/[0.04]">
                  <div className="img-zoom aspect-[4/3] relative">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 shadow-lg">
                      <ArrowRight className="w-3.5 h-3.5 text-gold" />
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gold bg-gold/8 px-2.5 py-1 rounded-full">{project.category}</span>
                    <h3 className="font-display text-base font-semibold text-charcoal group-hover:text-gold transition-colors mt-2.5 leading-snug">{project.title}</h3>
                    <p className="text-[12px] text-charcoal-light mt-1">{project.location}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={200}>
            <div className="text-center mt-14">
              <Button to="/portfolio" variant="outline" size="md">View All Projects <ArrowRight className="w-3.5 h-3.5" /></Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════ WHY CHOOSE US ═══════════════ */}
      <section className="py-24 md:py-32 bg-charcoal relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/[0.04] rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
          <SectionHeading label="Why Choose Us" title="The Aurea Difference" subtitle="What sets us apart is our unwavering commitment to quality, transparency, and client satisfaction." light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChooseUs.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 60}>
                <div className="group glass rounded-xl p-6 hover:bg-white/[0.08] transition-all duration-500 h-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                  <div className="w-10 h-10 bg-gold/15 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gold/25 transition-colors">
                    <DynamicIcon name={item.icon} className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-display text-[15px] font-semibold mb-2 text-white group-hover:text-gold transition-colors duration-300">{item.title}</h3>
                  <p className="text-white/65 text-[13px] leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ PROCESS ═══════════════ */}
      <section className="py-24 md:py-32 bg-ivory">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading label="How We Work" title="Our Design Process" subtitle="A streamlined, transparent process from vision to reality." />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {processSteps.map((step, index) => (
              <ScrollReveal key={step.step} delay={index * 80}>
                <div className="text-center group">
                  <div className="relative w-14 h-14 mx-auto mb-3">
                    <div className="w-full h-full rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)] border border-gold/10 flex items-center justify-center group-hover:shadow-[0_4px_20px_rgba(198,169,98,0.12)] group-hover:border-gold/25 transition-all duration-500">
                      <DynamicIcon name={step.icon} className="w-5 h-5 text-gold" />
                    </div>
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gold text-white text-[9px] font-bold rounded-md flex items-center justify-center shadow">{step.step}</span>
                  </div>
                  <h4 className="font-display text-[13px] font-semibold text-charcoal mb-1">{step.title}</h4>
                  <p className="text-[10px] text-charcoal-light leading-relaxed hidden md:block">{step.description.slice(0, 60)}…</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ TESTIMONIALS ═══════════════ */}
      <section className="py-24 md:py-32 bg-off-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading label="Client Love" title="What Our Clients Say" subtitle="Hear from homeowners and businesses we've served." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.slice(0, 3).map((t, index) => (
              <ScrollReveal key={t.id} delay={index * 80}>
                <div className="relative bg-white rounded-xl p-7 card-luxury h-full flex flex-col border border-black/[0.04]">
                  <div className="absolute top-5 right-6 font-elegant text-5xl text-gold/[0.08] leading-none select-none">"</div>
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (<Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />))}
                  </div>
                  <p className="text-charcoal-light leading-[1.8] flex-1 text-[13.5px]">"{t.content}"</p>
                  <div className="mt-5 pt-4 border-t border-black/[0.04] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/25 to-gold/5 flex items-center justify-center shrink-0 ring-2 ring-gold/10">
                      <span className="font-display text-gold font-bold text-sm">{t.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-charcoal text-sm leading-tight">{t.name}</div>
                      <div className="text-[11px] text-charcoal-light mt-0.5">{t.role}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={150}>
            <div className="text-center mt-14">
              <Button to="/testimonials" variant="outline" size="md">Read All Reviews <ArrowRight className="w-3.5 h-3.5" /></Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════ BEFORE & AFTER ═══════════════ */}
      <section className="py-24 md:py-32 bg-warm-grey">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading label="Transformations" title="Before & After" subtitle="See the dramatic transformations we create." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { before: 'https://images.pexels.com/photos/6890394/pexels-photo-6890394.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', after: 'https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', title: 'Living Room Transformation', location: 'Whitefield, Bangalore' },
              { before: 'https://images.pexels.com/photos/7836570/pexels-photo-7836570.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', after: 'https://images.pexels.com/photos/7031211/pexels-photo-7031211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600', title: 'Kitchen Makeover', location: 'HSR Layout, Bangalore' },
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="bg-white rounded-xl overflow-hidden card-luxury border border-black/[0.04]">
                  <div className="relative">
                    <div className="grid grid-cols-2">
                      <img src={item.before} alt={`Before`} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                      <img src={item.after} alt={`After`} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                    </div>
                    {/* center divider */}
                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[3px] bg-white z-10">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center">
                        <span className="text-gold text-xs font-bold">↔</span>
                      </div>
                    </div>
                    <span className="absolute top-3 left-3 bg-charcoal/70 backdrop-blur-sm text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-md z-20">Before</span>
                    <span className="absolute top-3 right-3 bg-gold/90 backdrop-blur-sm text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-md z-20">After</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base font-semibold text-charcoal">{item.title}</h3>
                    <p className="text-[12px] text-charcoal-light mt-0.5">{item.location}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1920" alt="Luxury interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-charcoal/90" />
        </div>
        {/* decorative floating element */}
        <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-48 h-48 border border-gold/10 rounded-full hidden lg:block" />
        <div className="absolute top-1/2 right-[10%] -translate-y-1/2 translate-x-6 translate-y-6 w-48 h-48 border border-gold/5 rounded-full hidden lg:block" />

        <div className="relative z-10 max-w-3xl mx-auto text-center px-5">
          <ScrollReveal>
            <span className="inline-flex items-center gap-3 text-gold-light/80 text-[11px] font-bold tracking-[0.3em] uppercase mb-6">
              <span className="w-10 h-px bg-gold/30" /> Let's Create Together <span className="w-10 h-px bg-gold/30" />
            </span>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <h2 className="font-display text-3xl md:text-5xl lg:text-[3.2rem] font-bold text-white mb-6 leading-[1.1]">
              Ready to Design Your<br /><span className="italic font-elegant font-normal text-gold-light text-[1.08em]">Dream Space?</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <p className="text-white/75 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
              Book a free consultation and let our experts turn your vision into reality.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={240}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button to="/book-consultation" variant="secondary" size="lg">Book Free Consultation</Button>
              <Button to="/contact" variant="white" size="lg">Contact Us <ChevronRight className="w-4 h-4" /></Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
