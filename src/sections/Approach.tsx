import { Reveal } from '../components/Reveal';

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We take the time to understand the business, the market, and what success actually looks like for this engagement.',
  },
  {
    num: '02',
    title: 'Strategy',
    desc: 'We develop a clear plan — the positioning, the phasing, the channels, and the milestones. Everything is explicit, not implied.',
  },
  {
    num: '03',
    title: 'Setup',
    desc: 'We build what is needed — whether that is a brand system, a digital presence, a campaign structure, or all of the above.',
  },
  {
    num: '04',
    title: 'Execution',
    desc: 'We coordinate delivery across all workstreams, keeping things on track and maintaining the standards set in the strategy phase.',
  },
  {
    num: '05',
    title: 'Review',
    desc: 'We assess what worked, identify what needs refinement, and make the adjustments that keep the engagement moving forward.',
  },
];

export function Approach() {
  return (
    <section className="bg-[#fafafa]">
      {/* How We Work */}
      <div className="px-6 md:px-12 lg:px-20 py-28 md:py-36 lg:py-48">
        <div className="max-w-[680px] mx-auto">
          <Reveal>
            <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-5 font-light">
              Our Approach
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="font-serif text-[2.25rem] md:text-5xl lg:text-[3.5rem] tracking-[-0.01em] leading-[1.08] mb-14 md:mb-18">
              How We Work
            </h2>
          </Reveal>

          <div className="space-y-7">
            <Reveal delay={160}>
              <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light">
                We do not operate as a traditional agency with a fixed team assigned to every account. We work through a curated network of specialists — strategists, marketers, designers, developers, and activation professionals who have spent their careers developing depth in specific disciplines.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light">
                For each engagement, we assemble the right combination of expertise. You get people who know the territory — not generalists covering ground they are learning on your project. Univens coordinates the whole, maintains quality across every workstream, and stays accountable for delivery.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Process Timeline */}
      <div className="px-6 md:px-12 lg:px-20 pb-28 md:pb-36">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-14 font-light">
              The Way an Engagement Works
            </p>
          </Reveal>

          <div>
            {steps.map((step, i) => (
              <Reveal key={i} delay={i * 90}>
                <div className="border-t border-neutral-200/80 py-9 md:py-11">
                  <div className="grid grid-cols-1 md:grid-cols-[70px_180px_1fr] gap-3 md:gap-8 items-start">
                    <span className="text-[13px] text-neutral-300 font-light tabular-nums">
                      {step.num}
                    </span>
                    <h3 className="font-serif text-xl md:text-[1.4rem] tracking-[-0.01em]">
                      {step.title}
                    </h3>
                    <p className="text-[14px] md:text-[15px] text-neutral-500 font-light leading-[1.8] md:pt-0.5">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-neutral-200/80" />
          </div>
        </div>
      </div>

      {/* Two Layers */}
      <div className="px-6 md:px-12 lg:px-20 pb-28 md:pb-36 lg:pb-48">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-5 font-light">
              Two Layers, One Relationship
            </p>
          </Reveal>

          <Reveal delay={80}>
            <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light mb-14 md:mb-16 max-w-xl">
              Every engagement runs across two layers simultaneously. This is not a handoff model. Both layers are managed by Univens throughout.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <Reveal delay={180}>
              <div className="border border-neutral-200/80 p-8 md:p-11 bg-white">
                <p className="text-[9px] tracking-[0.45em] uppercase text-neutral-400 mb-8 font-light">
                  Consulting Layer
                </p>
                <ul className="space-y-4">
                  {[
                    'Planning and strategic direction',
                    'Scoping and brief development',
                    'Quality review across all outputs',
                    'Client communication and reporting',
                  ].map((item, j) => (
                    <li key={j} className="text-[13px] text-neutral-600 font-light flex items-start gap-3 leading-[1.6]">
                      <span className="text-neutral-300 mt-px select-none">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="border border-neutral-200/80 border-t-0 md:border-t md:border-l-0 p-8 md:p-11 bg-white">
                <p className="text-[9px] tracking-[0.45em] uppercase text-neutral-400 mb-8 font-light">
                  Execution Layer
                </p>
                <ul className="space-y-4">
                  {[
                    'Creative and content production',
                    'Technical build and development',
                    'Campaign and activation delivery',
                    'Vendor and partner coordination',
                  ].map((item, j) => (
                    <li key={j} className="text-[13px] text-neutral-600 font-light flex items-start gap-3 leading-[1.6]">
                      <span className="text-neutral-300 mt-px select-none">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
