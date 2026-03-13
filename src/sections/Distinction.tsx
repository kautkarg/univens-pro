import { Reveal } from '../components/Reveal';

const points = [
  {
    title: 'We stay through execution.',
    desc: 'Most strategy engagements end with a document. Ours end when the work is done. We remain involved through delivery because that is where strategy either proves itself or fails.',
  },
  {
    title: 'We scope precisely.',
    desc: 'We do not propose work you do not need. Every engagement starts with understanding what is already in place and what the client can handle internally. The scope reflects that honestly.',
  },
  {
    title: 'We assign specialists, not generalists.',
    desc: 'The people who work on your project have depth in the specific discipline your project requires. They are not being stretched across functions outside their area.',
  },
  {
    title: 'We are direct.',
    desc: 'If a plan has a problem, we say so. If a decision is being made for the wrong reasons, we raise it. Clients benefit more from honest assessment than from agreement.',
  },
  {
    title: 'We are sized right.',
    desc: 'We are not a large agency managing dozens of accounts with junior teams on most of them. Engagements receive senior attention from people genuinely invested in the outcome.',
  },
];

export function Distinction() {
  return (
    <section className="bg-[#0a0a0a] px-6 md:px-12 lg:px-20 py-28 md:py-36 lg:py-48 overflow-hidden">
      {/* Subtle radial */}
      <div className="max-w-4xl mx-auto relative">
        <Reveal>
          <p className="text-[10px] tracking-[0.45em] uppercase text-white/25 mb-5 font-light">
            Why Univens
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="font-serif text-[2.25rem] md:text-5xl lg:text-[3.5rem] tracking-[-0.01em] leading-[1.08] text-white mb-6">
            What Makes
            <br />
            the Difference
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="text-[15px] md:text-base leading-[1.9] text-white/30 font-light mb-18 md:mb-22 max-w-lg">
            The distinction is not in the list of services. It is in how we work and what we hold ourselves accountable for.
          </p>
        </Reveal>

        <div className="space-y-11 md:space-y-14">
          {points.map((item, i) => (
            <Reveal key={i} delay={i * 90}>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-3 md:gap-16">
                <h3 className="font-serif text-xl md:text-[1.4rem] text-white tracking-[-0.01em] leading-[1.3]">
                  {item.title}
                </h3>
                <p className="text-[14px] text-white/35 font-light leading-[1.85]">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
