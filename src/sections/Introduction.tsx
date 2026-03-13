import { Reveal } from '../components/Reveal';

export function Introduction() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-28 md:py-36 lg:py-48">
      <div className="max-w-[680px] mx-auto">
        <Reveal>
          <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-5 font-light">
            Introduction
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="font-serif text-[2.25rem] md:text-5xl lg:text-[3.5rem] tracking-[-0.01em] leading-[1.08] mb-14 md:mb-18">
            What Univens Does
          </h2>
        </Reveal>

        <div className="space-y-7">
          <Reveal delay={150}>
            <p className="text-[17px] md:text-[19px] leading-[1.85] text-neutral-500 font-light">
              Most businesses do not struggle to generate ideas. They struggle to turn those ideas into something that works in the market.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="text-lg md:text-xl leading-[1.8] text-neutral-800 font-light">
              Univens exists to close that gap.
            </p>
          </Reveal>

          <Reveal delay={280}>
            <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light">
              We are a growth consultancy. We help businesses at meaningful inflection points — launching a new product, entering a new market, repositioning a brand, or building the infrastructure needed to grow.
            </p>
          </Reveal>

          <Reveal delay={340}>
            <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light">
              Our work is practical and grounded. We are not interested in strategy documents that sit on a shelf. We want the thinking to translate into action, and we stay involved until it does.
            </p>
          </Reveal>

          <Reveal delay={380}>
            <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light">
              We work with founders, brand owners, and business leaders who are serious about execution. The size of the business matters less than the clarity of the ambition and the willingness to work through the details.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Three Pillars */}
      <div className="max-w-5xl mx-auto mt-24 md:mt-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-neutral-200/70">
          {[
            {
              label: 'Not a handoff.',
              title: 'Strategy to Execution',
              desc: 'One partner accountable for both.',
            },
            {
              label: 'Not a generalist team.',
              title: 'Specialist Network',
              desc: 'The right expertise for each engagement.',
            },
            {
              label: 'Always scoped precisely.',
              title: 'Client-First',
              desc: 'No retainers you don\'t need.',
            },
          ].map((pillar, i) => (
            <Reveal key={i} delay={180 + i * 130}>
              <div className="bg-white p-8 md:p-10 lg:p-12 group">
                <p className="text-[9px] tracking-[0.4em] uppercase text-neutral-400 mb-6 font-light">
                  {pillar.label}
                </p>
                <h3 className="font-serif text-[1.35rem] md:text-2xl tracking-[-0.01em] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-[13px] text-neutral-500 leading-[1.7] font-light">
                  {pillar.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
