import { ScrollReveal } from './ScrollReveal';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({ label, title, subtitle, align = 'center', light = false }: SectionHeadingProps) {
  return (
    <div className={`mb-14 md:mb-20 ${align === 'center' ? 'text-center' : ''}`}>
      {label && (
        <ScrollReveal>
          <span
            className={`inline-block text-[11px] font-bold tracking-[0.25em] uppercase mb-4 px-4 py-1.5 rounded-full border ${
              light
                ? 'text-gold-light border-gold/20 bg-gold/5'
                : 'text-gold border-gold/15 bg-gold/5'
            }`}
          >
            {label}
          </span>
        </ScrollReveal>
      )}
      <ScrollReveal delay={80}>
        <h2
          className={`font-display text-3xl md:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] ${
            light ? 'text-white' : 'text-charcoal'
          } ${align === 'center' ? 'line-decoration-center' : 'line-decoration'}`}
        >
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={160}>
          <p
            className={`mt-5 text-[1.05rem] md:text-lg max-w-2xl leading-relaxed ${
              align === 'center' ? 'mx-auto' : ''
            } ${light ? 'text-white/75' : 'text-charcoal-light'}`}
          >
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
