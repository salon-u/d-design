import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-charcoal text-white relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/[0.03] rounded-full blur-[100px] pointer-events-none" />

      {/* Newsletter */}
      <div className="border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl md:text-2xl font-semibold text-white">Get Design Inspiration Delivered</h3>
            <p className="text-white/60 text-sm mt-1">Join our mailing list for trends, tips, and exclusive project previews.</p>
          </div>
          <div className="flex w-full lg:w-auto gap-0">
            <input type="email" placeholder="Enter your email" className="flex-1 lg:w-72 px-5 py-3 bg-white/[0.06] border border-white/10 rounded-l-lg text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-gold/40 transition-colors" />
            <button className="px-6 py-3 bg-gold text-white text-sm font-semibold tracking-wider uppercase rounded-r-lg hover:bg-gold-dark transition-colors cursor-pointer whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-md bg-gold/15 flex items-center justify-center">
                <span className="font-display text-lg font-bold text-gold leading-none">A</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-lg font-semibold text-white">Aurea</span>
                <span className="font-display text-lg font-light text-white/70">Interiors</span>
              </div>
            </Link>
            <p className="text-white/55 leading-relaxed mb-6 text-[13px] max-w-xs">
              Creating timeless, elegant interiors that transform spaces into extraordinary experiences. Premium interior design for homes, offices, and commercial spaces.
            </p>
            <div className="flex gap-2.5">
              {[
                { label: 'Instagram', svg: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
                { label: 'Facebook', svg: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
                { label: 'LinkedIn', svg: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
                { label: 'Pinterest', svg: 'M12 0a12 12 0 0 0-4.373 23.178c-.07-.633-.133-1.604.028-2.295.145-.624.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.683 0 1.012.512 1.012 1.127 0 .687-.437 1.714-.663 2.668-.189.796.399 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A12 12 0 1 0 12 0z' },
              ].map(s => (
                <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-lg bg-white/[0.08] flex items-center justify-center hover:bg-gold hover:scale-105 transition-all duration-300">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d={s.svg} /></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Portfolio', path: '/portfolio' },
                { label: 'Testimonials', path: '/testimonials' },
                { label: 'Consultation', path: '/book-consultation' },
                { label: 'Contact', path: '/contact' },
                { label: 'FAQ', path: '/faq' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/55 hover:text-gold text-[13px] transition-colors duration-300 flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-5">Services</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home Interior Design', path: '/services/residential-interior-design' },
                { label: 'Modular Kitchen', path: '/services/modular-kitchen-design' },
                { label: 'Living Room Design', path: '/services/living-room-interiors' },
                { label: 'Office Interiors', path: '/services/office-interior-design' },
                { label: 'Renovation', path: '/services/renovation-makeover' },
                { label: 'Turnkey Solutions', path: '/services/turnkey-interior-solutions' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/55 hover:text-gold text-[13px] transition-colors duration-300 flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-5">Contact</h4>
            <ul className="space-y-4 mb-6">
              <li>
                <a href={`tel:${BRAND.phone}`} className="flex items-start gap-3 text-white/60 hover:text-gold transition-colors text-[13px] group">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 group-hover:bg-gold/15 transition-colors"><Phone className="w-3.5 h-3.5" /></div>
                  <div className="pt-1">{BRAND.phone}</div>
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="flex items-start gap-3 text-white/60 hover:text-gold transition-colors text-[13px] group">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 group-hover:bg-gold/15 transition-colors"><Mail className="w-3.5 h-3.5" /></div>
                  <div className="pt-1">{BRAND.email}</div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/60 text-[13px]">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0"><MapPin className="w-3.5 h-3.5" /></div>
                  <div className="pt-1">{BRAND.address}</div>
                </div>
              </li>
            </ul>
            <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/15 px-5 py-2.5 rounded-lg text-[12px] font-semibold tracking-wider uppercase hover:bg-[#25D366]/20 transition-colors">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-[12px]">© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-white/40 hover:text-gold text-[12px] transition-colors">Privacy Policy</Link>
            <Link to="/terms-conditions" className="text-white/40 hover:text-gold text-[12px] transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
