import { Loader2, CheckCircle, Calendar, ArrowRight } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { useFormState } from '../hooks/useFormState';
import { projectTypes, budgetRanges, propertyTypes, BRAND } from '../data/siteData';

const initialForm = { name: '', phone: '', email: '', city: '', propertyType: '', projectType: '', budget: '', preferredDate: '', message: '' };

export function BookingPage() {
  const { formData, status, errors, handleChange, handleSubmit } = useFormState(initialForm);
  const onSubmit = (e: React.FormEvent) => { e.preventDefault(); handleSubmit(['name', 'phone', 'email', 'city', 'projectType']); };
  const inputCls = (err?: string) => `w-full px-4 py-3.5 bg-ivory/60 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold/50 transition-all duration-300 ${err ? 'border-red-300 bg-red-50/30' : 'border-black/[0.06]'}`;

  return (
    <div>
      <section className="relative pt-36 pb-24 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-gold-light/80 text-[11px] font-bold tracking-[0.25em] uppercase mb-5 glass rounded-full px-4 py-2"><span className="w-1.5 h-1.5 rounded-full bg-gold" /> Free Consultation</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] mb-6">Book Your Free <span className="italic font-elegant font-normal text-gold-light">Design Consultation</span></h1>
            <p className="text-white/75 text-lg leading-relaxed max-w-2xl">Take the first step towards your dream space. Our design experts will guide you through the process and provide a personalized plan.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-off-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-5 gap-14">
            <div className="lg:col-span-2">
              <ScrollReveal animation="slide-left">
                <div className="sticky top-28 space-y-8">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-charcoal mb-6 line-decoration">What to Expect</h2>
                    <div className="space-y-6">
                      {[
                        { num: '01', title: 'Free Consultation', desc: '30-45 min discussion about your project.' },
                        { num: '02', title: 'Design Ideas', desc: 'Initial concepts, materials & layout ideas.' },
                        { num: '03', title: 'Detailed Quote', desc: 'Transparent pricing, no hidden charges.' },
                        { num: '04', title: 'Timeline', desc: 'Realistic project schedule from start to finish.' },
                      ].map(item => (
                        <div key={item.num} className="flex gap-4">
                          <span className="font-display text-2xl font-bold text-gold/30 leading-none">{item.num}</span>
                          <div>
                            <div className="font-semibold text-charcoal text-sm">{item.title}</div>
                            <div className="text-[12px] text-charcoal-light mt-0.5">{item.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 bg-cream rounded-xl border border-gold/[0.06]">
                    <p className="text-[13px] text-charcoal-light leading-relaxed">
                      <strong className="text-charcoal block mb-1">Need immediate help?</strong>
                      Call <a href={`tel:${BRAND.phone}`} className="text-gold font-medium">{BRAND.phone}</a> or message on <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-medium">WhatsApp</a>
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-3">
              <ScrollReveal animation="slide-right">
                <div className="bg-white p-8 md:p-10 rounded-2xl shadow-[0_4px_32px_rgba(0,0,0,0.04)] border border-black/[0.03]">
                  {status === 'success' ? (
                    <div className="text-center py-16">
                      <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-10 h-10 text-green-500" /></div>
                      <h3 className="font-display text-2xl font-semibold text-charcoal mb-3">Consultation Booked!</h3>
                      <p className="text-charcoal-light max-w-sm mx-auto">Thank you! Our interior design expert will contact you shortly to confirm your consultation.</p>
                    </div>
                  ) : (
                    <form onSubmit={onSubmit} className="space-y-5">
                      <div className="flex items-center gap-2.5 mb-2"><Calendar className="w-5 h-5 text-gold" /><h3 className="font-display text-xl font-semibold text-charcoal">Your Details</h3></div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Name *</label><input type="text" name="name" value={formData.name} onChange={handleChange} className={inputCls(errors.name)} placeholder="Your full name" />{errors.name && <p className="text-red-500 text-[11px] mt-1">{errors.name}</p>}</div>
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Phone *</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputCls(errors.phone)} placeholder="+91 98765 43210" />{errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone}</p>}</div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Email *</label><input type="email" name="email" value={formData.email} onChange={handleChange} className={inputCls(errors.email)} placeholder="you@example.com" />{errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email}</p>}</div>
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">City *</label><input type="text" name="city" value={formData.city} onChange={handleChange} className={inputCls(errors.city)} placeholder="Your city" />{errors.city && <p className="text-red-500 text-[11px] mt-1">{errors.city}</p>}</div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Property Type</label><select name="propertyType" value={formData.propertyType} onChange={handleChange} className={inputCls() + ' bg-white'}><option value="">Select</option>{propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Project Type *</label><select name="projectType" value={formData.projectType} onChange={handleChange} className={inputCls(errors.projectType) + ' bg-white'}><option value="">Select</option>{projectTypes.map(t => <option key={t} value={t}>{t}</option>)}</select>{errors.projectType && <p className="text-red-500 text-[11px] mt-1">{errors.projectType}</p>}</div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Budget</label><select name="budget" value={formData.budget} onChange={handleChange} className={inputCls() + ' bg-white'}><option value="">Select</option>{budgetRanges.map(b => <option key={b} value={b}>{b}</option>)}</select></div>
                        <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Preferred Date</label><input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} className={inputCls()} /></div>
                      </div>
                      <div><label className="block text-[12px] font-semibold text-charcoal/70 mb-1.5 tracking-wide uppercase">Message</label><textarea name="message" value={formData.message} onChange={handleChange} rows={3} className={inputCls() + ' resize-none'} placeholder="Tell us about your project…" /></div>
                      <button type="submit" disabled={status === 'submitting'} className="w-full btn-shimmer bg-gold text-white py-4 rounded-lg text-[13px] font-bold tracking-[0.08em] uppercase hover:bg-gold-dark transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer shadow-[0_4px_20px_rgba(198,169,98,0.3)]">
                        {status === 'submitting' ? <><Loader2 className="w-4 h-4 animate-spin" /> Booking…</> : <>Book Free Consultation <ArrowRight className="w-4 h-4" /></>}
                      </button>
                      <p className="text-[11px] text-charcoal-light/70 text-center">We respect your privacy. Your info is never shared.</p>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
