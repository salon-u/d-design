@import "tailwindcss";

@theme {
  --color-cream: #F5F0EB;
  --color-cream-light: #FAF8F5;
  --color-cream-dark: #EDE5DB;
  --color-charcoal: #1A1A1A;
  --color-charcoal-light: #3D3D3D;
  --color-charcoal-mid: #2A2A2A;
  --color-gold: #C6A962;
  --color-gold-light: #D9C07A;
  --color-gold-dark: #A68B3E;
  --color-gold-muted: #C6A96233;
  --color-wood: #8B6F47;
  --color-wood-light: #A6845A;
  --color-wood-dark: #6B5535;
  --color-warm-grey: #E8E2DB;
  --color-warm-grey-dark: #B5AFA8;
  --color-off-white: #FDFBF7;
  --color-ivory: #F9F5EF;
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-elegant: 'Cormorant Garamond', Georgia, serif;
}

html { scroll-behavior: smooth; }

body {
  font-family: var(--font-body);
  color: var(--color-charcoal);
  background-color: var(--color-off-white);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  letter-spacing: 0.01em;
}

::selection { background-color: var(--color-gold); color: white; }

::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--color-gold); border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: var(--color-gold-dark); }

/* ────── keyframes ────── */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(32px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-40px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes slideInRight {
  from { opacity: 0; transform: translateX(40px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes kenburns {
  0%   { transform: scale(1.0); }
  100% { transform: scale(1.12); }
}
@keyframes slideDown {
  0%   { transform: translateY(-100%); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}
@keyframes borderGrow {
  from { width: 0; }
  to   { width: 100%; }
}

.animate-fade-in-up   { animation: fadeInUp   0.8s cubic-bezier(.22,1,.36,1) forwards; }
.animate-fade-in      { animation: fadeIn     0.65s ease-out forwards; }
.animate-slide-left   { animation: slideInLeft  0.8s cubic-bezier(.22,1,.36,1) forwards; }
.animate-slide-right  { animation: slideInRight 0.8s cubic-bezier(.22,1,.36,1) forwards; }
.animate-kenburns     { animation: kenburns 25s ease-in-out alternate infinite; }

/* ────── image hover ────── */
.img-zoom { overflow: hidden; }
.img-zoom img {
  transition: transform 0.7s cubic-bezier(.25,.46,.45,.94), filter 0.7s ease;
}
.img-zoom:hover img {
  transform: scale(1.06);
  filter: brightness(1.05);
}

/* ────── gradient helpers ────── */
.gold-gradient { background: linear-gradient(135deg, var(--color-gold), var(--color-gold-light)); }
.text-gold-gradient {
  background: linear-gradient(135deg, var(--color-gold-dark) 0%, var(--color-gold) 50%, var(--color-gold-light) 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}

/* ────── section decorators ────── */
.line-decoration::after {
  content: ''; display: block; width: 48px; height: 2px;
  background: linear-gradient(90deg, var(--color-gold), transparent);
  margin-top: 16px; border-radius: 2px;
}
.line-decoration-center::after {
  content: ''; display: block; width: 48px; height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-gold), transparent);
  margin: 16px auto 0; border-radius: 2px;
}

/* ────── glassmorphism ────── */
.glass {
  background: rgba(255,255,255,0.07);
  backdrop-filter: blur(16px) saturate(1.6);
  -webkit-backdrop-filter: blur(16px) saturate(1.6);
  border: 1px solid rgba(255,255,255,0.12);
}
.glass-dark {
  background: rgba(26,26,26,0.6);
  backdrop-filter: blur(20px) saturate(1.4);
  -webkit-backdrop-filter: blur(20px) saturate(1.4);
  border: 1px solid rgba(255,255,255,0.08);
}
.glass-light {
  background: rgba(255,255,255,0.7);
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  border: 1px solid rgba(255,255,255,0.5);
}

/* ────── card styles ────── */
.card-luxury {
  box-shadow: 0 1px 2px rgba(0,0,0,0.03), 0 4px 16px rgba(0,0,0,0.03);
  transition: box-shadow 0.5s ease, transform 0.5s cubic-bezier(.22,1,.36,1), border-color 0.5s ease;
}
.card-luxury:hover {
  box-shadow: 0 12px 48px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.03);
  transform: translateY(-6px);
}

/* ────── gold border card ────── */
.card-gold-border {
  position: relative;
}
.card-gold-border::after {
  content: '';
  position: absolute; bottom: 0; left: 0; right: 0; height: 3px;
  background: linear-gradient(90deg, var(--color-gold), var(--color-gold-light));
  border-radius: 0 0 12px 12px;
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.5s cubic-bezier(.22,1,.36,1);
}
.card-gold-border:hover::after {
  transform: scaleX(1);
}

/* ────── button shimmer ────── */
.btn-shimmer { position: relative; overflow: hidden; }
.btn-shimmer::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 45%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.15) 55%, transparent 60%);
  background-size: 200% 100%;
  animation: shimmer 3.5s ease-in-out infinite;
  pointer-events: none;
}

/* ────── hover underline ────── */
.hover-underline {
  position: relative;
  display: inline-block;
}
.hover-underline::after {
  content: ''; position: absolute; bottom: -2px; left: 0;
  width: 0; height: 1px; background: var(--color-gold);
  transition: width 0.4s cubic-bezier(.22,1,.36,1);
}
.hover-underline:hover::after { width: 100%; }

/* ────── divider ────── */
.divider-gold {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-gold-muted), transparent);
}

/* ────── clamp ────── */
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }

/* ────── focus ────── */
input:focus, select:focus, textarea:focus {
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

/* ────── page transition ────── */
main { animation: fadeIn 0.3s ease-out; }

/* ────── number counter style ────── */
.stat-number {
  font-variant-numeric: tabular-nums;
}

/* ────── before-after slider ────── */
.ba-divider {
  position: absolute; top: 0; bottom: 0; left: 50%;
  width: 3px; background: white; z-index: 10;
  transform: translateX(-50%);
}
.ba-divider::after {
  content: '⟷'; position: absolute; top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 32px; height: 32px; border-radius: 50%;
  background: white; color: var(--color-gold);
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: bold;
  box-shadow: 0 2px 12px rgba(0,0,0,0.15);
}
