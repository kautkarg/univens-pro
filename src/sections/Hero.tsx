import { useEffect, useState } from 'react';

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(t);
  }, []);

  const anim = (delayMs: number) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'translateY(0)' : 'translateY(32px)',
    transition: `opacity 1.3s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 1.3s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
  });

  const fadeOnly = (delayMs: number) => ({
    opacity: loaded ? 1 : 0,
    transition: `opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
  });

  return (
    <section className="relative min-h-screen bg-[#0a0a0a] flex flex-col overflow-hidden">
      {/* Subtle radial light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,_rgba(255,255,255,0.025)_0%,_transparent_65%)]" />

      {/* Center Content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center relative z-10 px-6">
        <div style={anim(200)}>
          <p className="text-white/25 text-[10px] sm:text-[11px] tracking-[0.55em] uppercase mb-8 md:mb-10 font-light">
            Growth Consultancy
          </p>
        </div>

        <h1
          className="font-serif text-white text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[9rem] xl:text-[10.5rem] leading-[0.85] tracking-[-0.015em]"
          style={anim(350)}
        >
          UNIVENS
        </h1>

        <div
          className="mt-10 md:mt-14 flex items-center gap-5 md:gap-9"
          style={anim(650)}
        >
          {['Strategy', 'Execution', 'Results'].map((word, i) => (
            <span key={word} className="flex items-center gap-5 md:gap-9">
              {i > 0 && <span className="block w-[3px] h-[3px] rounded-full bg-white/20" />}
              <span className="text-white/55 text-[13px] md:text-[15px] tracking-[0.22em] uppercase font-light">
                {word}
              </span>
            </span>
          ))}
        </div>

        <p
          className="mt-10 md:mt-14 text-white/30 text-[15px] md:text-[17px] max-w-md leading-[1.75] font-light"
          style={anim(850)}
        >
          A growth consultancy for businesses that want
          to move from planning to doing.
        </p>
      </div>

      {/* Bottom Bar */}
      <div
        className="flex items-end justify-between px-6 md:px-12 lg:px-20 pb-8 md:pb-12 relative z-10"
        style={fadeOnly(1200)}
      >
        <div className="flex items-center gap-4 md:gap-6">
          <span className="text-white/20 text-[10px] tracking-[0.25em] uppercase font-light">
            univens.in
          </span>
          <span className="text-white/10 text-[10px]">·</span>
          <span className="text-white/20 text-[10px] tracking-[0.25em] uppercase font-light">
            Nagpur · India
          </span>
        </div>
        <div className="flex flex-col items-center gap-3">
          <span className="text-white/20 text-[9px] tracking-[0.35em] uppercase font-light">
            Scroll
          </span>
          <div className="w-px h-9 bg-gradient-to-b from-white/25 to-transparent animate-breathe" />
        </div>
      </div>
    </section>
  );
}
