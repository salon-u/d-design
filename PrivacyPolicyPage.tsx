import { ArrowRight, Award, Users, Leaf, Lightbulb, Heart, Eye } from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';

export function AboutPage() {
  return (
    <div>
      <section className="relative pt-36 pb-24 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/[0.03] rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-gold-light/80 text-[11px] font-bold tracking-[0.25em] uppercase mb-5 glass rounded-full px-4 py-2"><span className="w-1.5 h-1.5 rounded-full bg-gold" /> About Us</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] mb-6">We Design Spaces That <span className="italic font-elegant font-normal text-gold-light">Inspire</span></h1>
            <p className="text-white/75 text-lg leading-relaxed max-w-2xl">Since 2012, Aurea Interiors has been transforming homes, offices, and commercial spaces into beautiful, functional environments that elevate everyday living.</p>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-off-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <ScrollReveal animation="slide-left">
              <div className="relative">
                <img src="https://images.pexels.com/photos/8837716/pexels-photo-8837716.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=560" alt="Design team at work" className="rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.1)] w-full" />
                <div className="absolute -bottom-6 -right-6 w-28 h-28 border border-gold/15 rounded-2xl hidden md:block" />
              </div>
            </ScrollReveal>
            <ScrollReveal animation="slide-right">
              <span className="inline-block text-[11px] font-bold tracking-[0.25em] uppercase text-gold mb-4 px-4 py-1.5 rounded-full border border-gold/15 bg-gold/5">Our Story</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal leading-[1.15] mb-7 line-decoration">From Passion to Premium Design</h2>
              <div className="space-y-5 text-charcoal-light leading-[1.85] text-[0.95rem]">
                <p>Aurea Interiors was founded with a simple yet powerful belief: that beautifully designed spaces have the power to transform lives. What began as a small studio with three passionate designers has grown into a full-service interior design firm with a team of 25+ professionals.</p>
                <p>Our name, "Aurea," derives from the Latin word for "golden" — symbolizing our commitment to the golden ratio of balance, proportion, and harmony in every space we design.</p>
                <p>Over the past 12 years, we've had the privilege of designing over 500 projects, working with discerning homeowners, innovative businesses, and visionary developers.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-16 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[{ value: '500+', label: 'Projects Delivered' }, { value: '25+', label: 'Design Experts' }, { value: '12+', label: 'Years Experience' }, { value: '98%', label: 'Client Satisfaction' }].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 100}>
                <div className="text-center py-6">
                  <div className="font-display text-4xl md:text-5xl font-bold text-gold leading-none">{stat.value}</div>
                  <div className="text-white/60 text-[11px] font-medium tracking-[0.15em] uppercase mt-3">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHeading label="Our Values" title="What Drives Us" subtitle="Our core values guide every design decision we make, ensuring exceptional results every time." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Award, title: 'Design Excellence', desc: "We pursue perfection in every detail, from space planning to the final accessory placement. Our designs are beautiful, functional, durable, and timeless." },
              { icon: Heart, title: 'Client Partnership', desc: 'We treat every client relationship as a partnership. Your input, preferences, and satisfaction are at the heart of our process.' },
              { icon: Eye, title: 'Honest Craftsmanship', desc: 'We work with the best craftsmen and use premium materials. No shortcuts — only honest, quality workmanship that stands the test of time.' },
              { icon: Lightbulb, title: 'Innovation & Creativity', desc: 'We stay at the forefront of design trends while maintaining timeless sensibilities. Every space gets a fresh, creative perspective.' },
              { icon: Leaf, title: 'Sustainability', desc: 'We are committed to eco-conscious design choices, using sustainable materials and energy-efficient solutions wherever possible.' },
              { icon: Users, title: 'Transparency', desc: 'Clear communication, detailed quotations, and no hidden costs. Trust is the foundation of great design partnerships.' },
            ].map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 80}>
                <div className="bg-white p-8 rounded-xl card-luxury h-full border border-black/[0.03]">
                  <div className="w-11 h-11 bg-gold/10 rounded-lg flex items-center justify-center mb-5"><value.icon className="w-5 h-5 text-gold" /></div>
                  <h3 className="font-display text-lg font-semibold text-charcoal mb-3">{value.title}</h3>
                  <p className="text-[13px] text-charcoal-light leading-relaxed">{value.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-off-white">
        <div className="max-w-3xl mx-auto text-center px-5">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal mb-6">Ready to Work With Us?</h2>
            <p className="text-charcoal-light text-lg mb-10 max-w-xl mx-auto leading-relaxed">Let's discuss your project over a cup of coffee. We'd love to hear about your vision and show you how we can bring it to life.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button to="/book-consultation" variant="secondary" size="lg">Book Consultation</Button>
              <Button to="/portfolio" variant="outline" size="lg">View Our Work <ArrowRight className="w-3.5 h-3.5" /></Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
