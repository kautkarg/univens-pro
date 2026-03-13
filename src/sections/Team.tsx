import { Reveal } from '../components/Reveal';

const team = [
  {
    name: 'Arjun Mehta',
    initials: 'AM',
    role: 'Growth Strategy Consultant',
    bio: 'Twelve years in brand positioning and market entry strategy across FMCG and consumer goods. Has led launch planning for regional and national brands in Tier-1 and Tier-2 Indian markets.',
  },
  {
    name: 'Priya Nair',
    initials: 'PN',
    role: 'Digital Infrastructure Specialist',
    bio: 'Focuses on web platforms, digital ecosystems, and technical setup for product launches. Has built digital infrastructure for brands across retail, wellness, and food and beverage.',
  },
  {
    name: 'Rohan Desai',
    initials: 'RD',
    role: 'Creative & Brand Communication Lead',
    bio: 'Specialises in brand storytelling, design systems, and campaign creatives. Strong background in visual identity and communication across print and digital channels.',
  },
  {
    name: 'Sneha Kulkarni',
    initials: 'SK',
    role: 'Marketing & Activation Strategist',
    bio: 'Experienced in local market activation, on-ground campaign management, and consumer engagement across health, lifestyle, and premium consumer categories.',
  },
  {
    name: 'Vikram Joshi',
    initials: 'VJ',
    role: 'Content & Digital Marketing Specialist',
    bio: 'Works across content strategy, social media, and paid digital. Brings structured thinking to how a brand builds and sustains awareness through the launch window.',
  },
  {
    name: 'Ananya Sharma',
    initials: 'AS',
    role: 'Brand Research & Audience Analyst',
    bio: 'Focuses on consumer insight, category research, and audience mapping. Helps ground brand decisions in a clear understanding of who the product is for.',
  },
];

const affiliations = ['Disney+ Hotstar', 'Nickelodeon', 'Amazon', 'Viacom18', 'Colors TV'];

export function Team() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-28 md:py-36 lg:py-48">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-5 font-light">
            The People
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="font-serif text-[2.25rem] md:text-5xl lg:text-[3.5rem] tracking-[-0.01em] leading-[1.08] mb-6">
            The Expertise
            <br />
            Behind Univens
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light mb-18 md:mb-24 max-w-xl">
            Univens draws on a network of professionals who have spent their careers developing real depth in specific disciplines. Rather than maintaining a large permanent team, we bring together the right people for each engagement.
          </p>
        </Reveal>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-200/70">
          {team.map((member, i) => (
            <Reveal key={i} delay={i * 90}>
              <div className="bg-white p-8 md:p-9 h-full">
                <div className="w-11 h-11 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center mb-6">
                  <span className="text-[10px] tracking-[0.1em] text-neutral-400 font-medium">
                    {member.initials}
                  </span>
                </div>
                <h3 className="font-serif text-[1.15rem] tracking-[-0.01em] mb-1">
                  {member.name}
                </h3>
                <p className="text-[9px] tracking-[0.35em] uppercase text-neutral-400 mb-5 font-light">
                  {member.role}
                </p>
                <p className="text-[13px] text-neutral-500 font-light leading-[1.8]">
                  {member.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Industry Exposure */}
        <Reveal delay={200}>
          <div className="mt-20 md:mt-28">
            <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-5 font-light">
              Industry &amp; Brand Exposure
            </p>
            <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light mb-10 max-w-xl">
              Members of the Univens network have contributed to projects across media, entertainment, and consumer sectors. That experience carries into every engagement.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 items-center">
              {affiliations.map((name, i) => (
                <span
                  key={i}
                  className="text-[13px] text-neutral-300 tracking-wide font-light"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
