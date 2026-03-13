import { Reveal } from '../components/Reveal';

const services = [
  {
    num: '01',
    title: 'Brand Strategy and Positioning',
    desc: 'Clarity about who you are and why it matters to the people you want to reach.',
    items: [
      'Market and audience analysis',
      'Competitive and category mapping',
      'Brand positioning and messaging framework',
      'Brand identity review or development',
      'Brand guidelines and communication standards',
    ],
  },
  {
    num: '02',
    title: 'Product and Market Launch',
    desc: 'A structured approach to bringing a new product or brand to market with clarity and momentum.',
    items: [
      'Launch strategy and phasing plan',
      'Channel selection and prioritisation',
      'Pre-launch build and go-to-market execution',
      'On-ground activation and retail engagement',
      'Launch event planning and management',
    ],
  },
  {
    num: '03',
    title: 'Digital Infrastructure',
    desc: 'The online presence a brand needs to be taken seriously and found by the right people.',
    items: [
      'Website design and development',
      'Social media setup and management',
      'Search visibility and basic SEO',
      'Content calendar and publishing workflow',
      'Digital asset creation and management',
    ],
  },
  {
    num: '04',
    title: 'Marketing and Campaign Execution',
    desc: 'Campaigns and materials designed to move people from awareness to action.',
    items: [
      'Campaign strategy and creative direction',
      'Social media and digital advertising',
      'Influencer and community engagement',
      'PR and media outreach',
      'Performance tracking and optimisation',
    ],
  },
  {
    num: '05',
    title: 'Collateral and Creative Production',
    desc: 'The materials that represent the brand across every touchpoint.',
    items: [
      'Brand brochures and company profiles',
      'Pitch decks and investor presentations',
      'Trade and distributor materials',
      'Retail display and event assets',
      'Social media and digital creatives',
    ],
  },
];

export function Services() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-28 md:py-36 lg:py-48">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-5 font-light">
            Services
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="font-serif text-[2.25rem] md:text-5xl lg:text-[3.5rem] tracking-[-0.01em] leading-[1.08] mb-6">
            What We Can Do
            <br />
            For You
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light mb-18 md:mb-24 max-w-xl">
            Univens works across a defined set of domains. Within each, the scope is calibrated to what the client actually needs — rather than delivered as a fixed package.
          </p>
        </Reveal>

        <div>
          {services.map((service, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="border-t border-neutral-200/80 py-10 md:py-13">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-20">
                  <div>
                    <span className="text-[12px] text-neutral-300 font-light tabular-nums">
                      {service.num}
                    </span>
                    <h3 className="font-serif text-[1.4rem] md:text-[1.65rem] tracking-[-0.01em] mt-2.5 mb-3.5">
                      {service.title}
                    </h3>
                    <p className="text-[14px] text-neutral-500 font-light leading-[1.75]">
                      {service.desc}
                    </p>
                  </div>
                  <div className="lg:pt-7">
                    <ul className="space-y-3">
                      {service.items.map((item, j) => (
                        <li
                          key={j}
                          className="text-[13px] text-neutral-500 font-light flex items-start gap-3 leading-[1.65]"
                        >
                          <span className="text-neutral-300 mt-px select-none">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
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
