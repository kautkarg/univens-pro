import { Reveal } from '../components/Reveal';

const engagements = [
  {
    letter: 'A',
    title: 'Strategic Consulting',
    what: 'Univens develops the strategy, positioning, and execution plan. The client manages implementation with Univens providing structured direction and ongoing critical review.',
    forWhom: 'For clients with internal teams who need a sharp, independent strategic perspective to anchor their launch or growth initiative.',
  },
  {
    letter: 'B',
    title: 'Complete Growth Partnership',
    what: 'End-to-end support from strategy through execution. Univens coordinates all workstreams as a single accountable partner across branding, digital, marketing, and activation.',
    forWhom: 'For clients who want one relationship managing the full initiative without the complexity of coordinating multiple agencies.',
  },
  {
    letter: 'C',
    title: 'Brand and Digital Setup',
    what: 'A focused engagement to establish the brand\'s identity, digital presence, and core asset foundation. Covers brand guidelines, web, social setup, and the asset library needed to operate.',
    forWhom: 'For clients at an early stage who need to build a credible brand before moving into active market engagement.',
  },
  {
    letter: 'D',
    title: 'Campaign and Activation',
    what: 'Design and delivery of a marketing campaign or activation programme. Assumes strategic and brand foundations are already in place.',
    forWhom: 'For clients who are ready to go to market and need execution capability rather than strategic planning.',
  },
  {
    letter: 'E',
    title: 'Project-Based Support',
    what: 'Discrete, well-defined projects such as a website rebuild, a brand refresh, a pitch deck, or a specific campaign deliverable. Scoped clearly, delivered to a fixed brief.',
    forWhom: 'For clients who know exactly what they need and want a reliable partner to deliver it well.',
  },
];

export function Engagement() {
  return (
    <section className="bg-[#fafafa] px-6 md:px-12 lg:px-20 py-28 md:py-36 lg:py-48">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-5 font-light">
            Working Together
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="font-serif text-[2.25rem] md:text-5xl lg:text-[3.5rem] tracking-[-0.01em] leading-[1.08] mb-6">
            Ways to Engage
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light mb-18 md:mb-24 max-w-xl">
            Engagements are shaped by what the client actually needs. There is no single fixed model. The structure is defined through conversation, not imposed from the outset.
          </p>
        </Reveal>

        <div>
          {engagements.map((eng, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="border-t border-neutral-200/80 py-10 md:py-12">
                <div className="grid grid-cols-1 lg:grid-cols-[50px_1fr_1fr] gap-4 lg:gap-12">
                  <span className="font-serif text-[1.75rem] text-neutral-200 leading-none">
                    {eng.letter}
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.25rem] md:text-[1.4rem] tracking-[-0.01em] mb-3.5">
                      {eng.title}
                    </h3>
                    <p className="text-[14px] text-neutral-500 font-light leading-[1.8]">
                      {eng.what}
                    </p>
                  </div>
                  <div className="lg:pt-1">
                    <p className="text-[13px] text-neutral-400 font-light leading-[1.8] italic">
                      {eng.forWhom}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-neutral-200/80" />
        </div>
      </div>
    </section>
  );
}
