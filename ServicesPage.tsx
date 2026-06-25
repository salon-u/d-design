import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '../components/Button';
import { ScrollReveal } from '../components/ScrollReveal';
import { faqs } from '../data/siteData';

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <section className="relative pt-36 pb-24 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-gold-light/80 text-[11px] font-bold tracking-[0.25em] uppercase mb-5 glass rounded-full px-4 py-2"><span className="w-1.5 h-1.5 rounded-full bg-gold" /> FAQ</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] mb-6">Frequently Asked <span className="italic font-elegant font-normal text-gold-light">Questions</span></h1>
            <p className="text-white/75 text-lg leading-relaxed">Find answers to common questions about our services, process, pricing, and more.</p>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-off-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <ScrollReveal key={index} delay={index * 40}>
                <div className={`bg-white rounded-xl overflow-hidden border transition-all duration-400 ${openIndex === index ? 'border-gold/20 shadow-[0_4px_20px_rgba(198,169,98,0.06)]' : 'border-black/[0.04]'}`}>
                  <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="w-full flex items-center justify-between p-6 text-left cursor-pointer group">
                    <span className={`font-display text-[15px] md:text-base font-semibold pr-6 transition-colors duration-300 ${openIndex === index ? 'text-gold' : 'text-charcoal group-hover:text-gold'}`}>{faq.question}</span>
                    <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${openIndex === index ? 'bg-gold/10 rotate-180' : 'bg-gray-50'}`}>
                      <ChevronDown className={`w-4 h-4 transition-colors ${openIndex === index ? 'text-gold' : 'text-charcoal-light/60'}`} />
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-400 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="px-6 pb-6 text-charcoal-light leading-[1.85] text-[14px]">{faq.answer}</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={200}>
            <div className="text-center mt-16 p-10 bg-cream rounded-2xl border border-gold/[0.06]">
              <h3 className="font-display text-2xl font-semibold text-charcoal mb-3">Still Have Questions?</h3>
              <p className="text-charcoal-light text-[15px] mb-7">We're happy to help. Get in touch and we'll respond promptly.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button to="/contact" variant="primary" size="md">Contact Us</Button>
                <Button to="/book-consultation" variant="secondary" size="md">Book Consultation</Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
