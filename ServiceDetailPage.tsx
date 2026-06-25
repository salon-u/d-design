import { Phone, Mail, MapPin, Clock, Send, Loader2, CheckCircle } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeading } from '../components/SectionHeading';
import { useFormState } from '../hooks/useFormState';
import { BRAND, projectTypes, budgetRanges } from '../data/siteData';

const initialForm = { name: '', phone: '', email: '', projectType: '', budget: '', message: '' };

export function ContactPage() {
  const { formData, status, errors, handleChange, handleSubmit } = useFormState(initialForm);
  const onSubmit = (e: React.FormEvent) => { e.preventDefault(); handleSubmit(['name', 'phone', 'email', 'message']); };
  const inputCls = (err?: string) => `w-full px-4 py-3.5 bg-ivory/60 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold/50 transition-all duration-300 ${err ? 'border-red-300 bg-red-50/30' : 'border-black/[0.06]'}`;

  return (
    <div>
      <section className="relative pt-36 pb-24 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-gold-light/80 text-[11px] font-bold tracking-[0.25em] uppercase mb-5 glass rounded-full px-4 py-2"><span className="w-1.5 h-1.5 rounded-full bg-gold" /> Contact Us</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] mb-6">Let's Start a <span className="italic font-elegant font-normal text-gold-light">Conversation</span></h1>
            <p className="text-white/75 text-lg leading-relaxed">Whether you have a question, want to discuss a project, or just want to say hello — we're here and happy to help.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-off-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-5 gap-14">
            <div className="lg:col-span-2">
              <ScrollReveal animation="slide-left">
                <div className="space-y-8">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-charcoal mb-6 line-decoration">Get in Touch</h2>
                    <p className="text-charcoal-light leading-relaxed mb-8 text-[0.95rem]">Visit our studio, give us a call, or drop us a message. We typically respond within 2 hours during business hours.</p>
                  </div>
                  <div className="space-y-5">
                    {[
                      { icon: Phone, label: 'Phone', value: BRAND.phone, href: `tel:${BRAND.phone}` },
                      { icon: Mail, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
                      { icon: MapPin, label: 'Studio', value: BRAND.address },
                      { icon: Clock, label: 'Hours', value: 'Mon – Sat: 10 AM – 7 PM' },
                    ].map(item => (
                      <div key={item.label} className="flex items-start gap-4 group">
                        <div className="w-11 h-11 bg-gold/8 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-gold/15 transition-colors"><item.icon className="w-4.5 h-4.5 text-gold" /></div>
                        <div className="pt-0.5">
                          <div className="text-[11px] font-bold tracking-widest uppercase text-charcoal-light/60 mb-0.5">{item.label}</div>
                          {item.href ? <a href={item.href} className="text-charcoal hover:text-gold transition-colors text-[14px] font-medium">{item.value}</a> : <div className="text-charcoal/80 text-[14px]">{item.value}</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                  <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/15 px-6 py-3 rounded-lg text-[12px] font-semibold tracking-wider uppercase hover:bg-[#25D366]/20 transition-colors">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-3">
              <ScrollReveal animation="slide-right">
                <div className="bg-white p-8 md:p-10 rounded-2xl shadow-[0_4px_32px_rgba(0,0,0,0.04)] border border-black/[0.03]">
                  <h2 className="font-display text-xl font-semibold text-charcoal mb-6">Send Us a Message</h2>
                  {status === 'success' ? (
                    <div className="text-center py-16">
                      <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-10 h-10 text-green-500" /></div>
                      <h3 className="font-display text-xl font-semibold text-charcoal mb-2">Message Sent!</h3>
                      <p className="text-charcoal-light">Our team will get back to you within 2 hours.</p>
                    </div>
                  ) : (
                    <form onSubmit={onSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Name *</label><input type="text" name="name" value={formData.name} onChange={handleChange} className={inputCls(errors.name)} placeholder="Your full name" />{errors.name && <p className="text-red-500 text-[11px] mt-1">{errors.name}</p>}</div>
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Phone *</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputCls(errors.phone)} placeholder="+91 98765 43210" />{errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone}</p>}</div>
                      </div>
                      <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Email *</label><input type="email" name="email" value={formData.email} onChange={handleChange} className={inputCls(errors.email)} placeholder="you@example.com" />{errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email}</p>}</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Project Type</label><select name="projectType" value={formData.projectType} onChange={handleChange} className={inputCls() + ' bg-white'}><option value="">Select</option>{projectTypes.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Budget</label><select name="budget" value={formData.budget} onChange={handleChange} className={inputCls() + ' bg-white'}><option value="">Select</option>{budgetRanges.map(b => <option key={b} value={b}>{b}</option>)}</select></div>
                      </div>
                      <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Message *</label><textarea name="message" value={formData.message} onChange={handleChange} rows={4} className={inputCls(errors.message) + ' resize-none'} placeholder="Tell us about your project…" />{errors.message && <p className="text-red-500 text-[11px] mt-1">{errors.message}</p>}</div>
                      <button type="submit" disabled={status === 'submitting'} className="w-full bg-charcoal text-white py-4 rounded-lg text-[13px] font-bold tracking-[0.08em] uppercase hover:bg-charcoal-light transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer">
                        {status === 'submitting' ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</> : <><Send className="w-4 h-4" /> Send Message</>}
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-warm-grey">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14">
          <SectionHeading label="Visit Us" title="Our Studio Location" />
          <div className="rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] h-[400px] bg-gray-200 border border-black/[0.03]">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.609!3d12.972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBangalore%2C+Karnataka!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Location" />
          </div>
        </div>
      </section>
    </div>
  );
}
