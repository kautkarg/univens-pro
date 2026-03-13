import { Reveal } from '../components/Reveal';

const clientTypes = [
  {
    num: '01',
    title: 'New Brand or Product Launches',
    desc: 'Businesses introducing a new product to market and needing help with everything from positioning and brand identity to digital setup and launch activation. We have particular experience with consumer goods, food and beverage, health and wellness, and lifestyle categories.',
  },
  {
    num: '02',
    title: 'Established Businesses Repositioning',
    desc: 'Companies that have been operating for some time and need to rethink how they present themselves to the market. This might involve a brand refresh, a new audience segment, a change in pricing tier, or a shift in channels.',
  },
  {
    num: '03',
    title: 'Founders Building from Scratch',
    desc: 'Entrepreneurs at an early stage who need a structured partner to help them develop the brand, build the digital presence, and get to market. We are comfortable working with incomplete information and helping clients think through decisions they have not yet made.',
  },
  {
    num: '04',
    title: 'Manufacturers Moving into Brand Ownership',
    desc: 'Businesses that have historically operated in a B2B or production capacity and are now building their own consumer-facing brand. This is a meaningful transition — one that requires a different kind of thinking than manufacturing expertise alone provides.',
  },
];

export function Clients() {
  return (
    <section className="bg-[#fafafa] px-6 md:px-12 lg:px-20 py-28 md:py-36 lg:py-48">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-5 font-light">
            Our Clients
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="font-serif text-[2.25rem] md:text-5xl lg:text-[3.5rem] tracking-[-0.01em] leading-[1.08] mb-6">
            Who We Work With
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light mb-6 max-w-xl">
            Univens is not the right partner for every business, and we are honest about that. We work best with clients who have a clear ambition and a genuine commitment to doing the work required.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light mb-18 md:mb-24 max-w-xl">
            The businesses we work with share a common characteristic: they are at a point where the decisions made in the next few months will determine a great deal about where they end up.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-200/70">
          {clientTypes.map((client, i) => (
            <Reveal key={i} delay={i * 110}>
              <div className="bg-[#fafafa] p-8 md:p-10 lg:p-13 h-full">
                <span className="font-serif text-[2.5rem] md:text-[3rem] text-neutral-200/80 leading-none block mb-4">
                  {client.num}
                </span>
                <h3 className="font-serif text-[1.2rem] md:text-[1.35rem] tracking-[-0.01em] mb-4">
                  {client.title}
                </h3>
                <p className="text-[13px] text-neutral-500 font-light leading-[1.8]">
                  {client.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
