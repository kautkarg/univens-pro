import { useState, useEffect } from 'react';
import { Reveal } from './components/Reveal';
import { Hero } from './sections/Hero';
import { Introduction } from './sections/Introduction';
import { Approach } from './sections/Approach';
import { Services } from './sections/Services';
import { Clients } from './sections/Clients';
import { Team } from './sections/Team';
import { Engagement } from './sections/Engagement';
import { Distinction } from './sections/Distinction';
import { Contact } from './sections/Contact';

/* ——— Narrative Pause ———
   A single statement in large serif type that creates
   breathing room between content sections. */
function Pause({ text, dark }: { text: string; dark?: boolean }) {
  return (
    <section
      className={`px-6 md:px-12 lg:px-20 py-20 md:py-28 lg:py-32 ${
        dark ? 'bg-[#0a0a0a]' : ''
      }`}
    >
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <p
            className={`font-serif text-[1.45rem] md:text-[1.75rem] lg:text-[2rem] leading-[1.45] tracking-[-0.01em] font-normal ${
              dark ? 'text-white/20' : 'text-neutral-250 text-neutral-300'
            }`}
          >
            {text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ——— Navigation ———
   Transparent on the hero, white with border when scrolled. */
function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        scrolled
          ? 'bg-white/92 backdrop-blur-lg border-b border-neutral-100/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
          : 'bg-transparent border-b border-transparent'
      }`}
      style={{ backdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none' }}
    >
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 h-[60px]">
        <a
          href="#"
          className={`text-[12px] tracking-[0.3em] uppercase font-light transition-colors duration-700 ${
            scrolled ? 'text-neutral-800' : 'text-white/60'
          }`}
        >
          Univens
        </a>
        <a
          href="mailto:connect@univens.in"
          className={`text-[12px] tracking-[0.08em] font-light transition-colors duration-700 hover:opacity-50 ${
            scrolled ? 'text-neutral-500' : 'text-white/30'
          }`}
        >
          Let's Talk
        </a>
      </div>
    </nav>
  );
}

/* ——— App ———
   The complete narrative journey:
   Curiosity → Understanding → Trust → Confidence → Action */
export function App() {
  return (
    <main className="font-sans antialiased selection:bg-neutral-900 selection:text-white">
      <Navigation />

      {/* 1. CURIOSITY */}
      <Hero />

      {/* 2. UNDERSTANDING */}
      <Introduction />

      {/* — Narrative pause — */}
      <Pause text="The gap between planning and doing is where most growth initiatives fail." />

      {/* 3. TRUST — Methodology */}
      <Approach />

      {/* 4. TRUST — Capability */}
      <Services />

      {/* — Narrative pause — */}
      <Pause text="The right partner is not the one who offers the most. It is the one who understands what you actually need." />

      {/* 5. IDENTIFICATION */}
      <Clients />

      {/* 6. CREDIBILITY */}
      <Team />

      {/* 7. CLARITY */}
      <Engagement />

      {/* 8. CONVICTION */}
      <Distinction />

      {/* 9. ACTION */}
      <Contact />
    </main>
  );
}
