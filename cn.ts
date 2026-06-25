import { BRAND } from '../data/siteData';

export function PrivacyPolicyPage() {
  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div><h2 className="font-display text-xl font-semibold text-charcoal mb-4">{title}</h2><div className="text-charcoal-light leading-[1.85] text-[15px] space-y-3">{children}</div></div>
  );
  const Li = ({ children }: { children: React.ReactNode }) => (
    <li className="flex items-start gap-2.5"><span className="w-1.5 h-1.5 bg-gold rounded-full mt-2 shrink-0" /><span>{children}</span></li>
  );

  return (
    <div>
      <section className="relative pt-36 pb-24 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-white/60 text-sm">Last updated: January 2025</p>
        </div>
      </section>
      <section className="py-24 bg-off-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-10">
          <Section title="Introduction"><p>{BRAND.name} respects your privacy and is committed to protecting your personal data. This policy explains how we collect, use, and safeguard your information.</p></Section>
          <Section title="Information We Collect"><p>We may collect:</p><ul className="space-y-2 mt-2"><Li>Contact information (name, email, phone, address)</Li><Li>Project details (property type, budget, requirements)</Li><Li>Communication records</Li><Li>Website usage data (cookies, device information)</Li></ul></Section>
          <Section title="How We Use Your Information"><ul className="space-y-2"><Li>Respond to inquiries and consultation requests</Li><Li>Provide and improve our interior design services</Li><Li>Send project updates and relevant communications</Li><Li>Improve our website and user experience</Li><Li>Comply with legal obligations</Li></ul></Section>
          <Section title="Data Security"><p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.</p></Section>
          <Section title="Third-Party Sharing"><p>We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist in operating our business.</p></Section>
          <Section title="Your Rights"><p>You have the right to access, correct, delete, or restrict the processing of your personal data. Contact us at {BRAND.email}.</p></Section>
          <Section title="Contact Us"><p>Email: {BRAND.email}<br />Phone: {BRAND.phone}<br />Address: {BRAND.address}</p></Section>
        </div>
      </section>
    </div>
  );
}
