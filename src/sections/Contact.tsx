import { Reveal } from '../components/Reveal';

const prepItems = [
  'What stage you are at — early planning, ready to launch, or already in market',
  'What the business does — the product, the market, and the target customer',
  'What the challenge is — the specific problem or opportunity you are addressing',
  'What you have already tried — what has worked and what has not',
  'What success looks like — a practical definition of a good outcome',
];

export function Contact() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-28 md:py-36 lg:py-48">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <p className="text-[10px] tracking-[0.45em] uppercase text-neutral-400 mb-5 font-light">
            Getting Started
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="font-serif text-[2.25rem] md:text-5xl lg:text-[3.5rem] tracking-[-0.01em] leading-[1.08] mb-6">
            Let's Have a
            <br />
            Conversation
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light mb-6 max-w-xl">
            The next step is a straightforward conversation about your situation — what you are working on, where the complexity lies, and whether there is a genuine fit.
          </p>
        </Reveal>

        <Reveal delay={220}>
          <p className="text-[15px] md:text-base leading-[1.9] text-neutral-500 font-light mb-16 md:mb-20 max-w-xl">
            We do not use that conversation as a sales call. We use it to understand your business well enough to give you an honest view of what we recommend and why. If there is a fit, we outline a specific scope and approach. If there is not, we tell you that too.
          </p>
        </Reveal>

        {/* Before We Speak */}
        <Reveal delay={280}>
          <div className="border border-neutral-200/80 p-8 md:p-11 mb-18 md:mb-22">
            <p className="text-[9px] tracking-[0.45em] uppercase text-neutral-400 mb-7 font-light">
              Before We Speak
            </p>
            <p className="text-[13px] text-neutral-500 font-light leading-[1.75] mb-7">
              It is useful — but not required — to have a general sense of the following:
            </p>
            <ul className="space-y-3.5">
              {prepItems.map((item, i) => (
                <li
                  key={i}
                  className="text-[13px] text-neutral-500 font-light flex items-start gap-3 leading-[1.7]"
                >
                  <span className="text-neutral-300 mt-px select-none">—</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-[13px] text-neutral-400 font-light leading-[1.75] mt-7 italic">
              None of this needs to be fully resolved. Uncertainty about the details is not an obstacle to a good first conversation.
            </p>
          </div>
        </Reveal>

        {/* Contact Details */}
        <Reveal delay={340}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
            <div>
              <p className="text-[9px] tracking-[0.45em] uppercase text-neutral-400 mb-3.5 font-light">
                Email
              </p>
              <a
                href="mailto:connect@univens.in"
                className="text-[15px] md:text-base text-neutral-900 hover:text-neutral-400 transition-colors duration-500 font-light"
              >
                connect@univens.in
              </a>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.45em] uppercase text-neutral-400 mb-3.5 font-light">
                Web
              </p>
              <a
                href="https://univens.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] md:text-base text-neutral-900 hover:text-neutral-400 transition-colors duration-500 font-light"
              >
                univens.in
              </a>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.45em] uppercase text-neutral-400 mb-3.5 font-light">
                Location
              </p>
              <p className="text-[15px] md:text-base text-neutral-900 font-light leading-relaxed">
                Nagpur, Maharashtra
                <br />
                India
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Footer */}
      <Reveal delay={380}>
        <div className="max-w-5xl mx-auto mt-28 md:mt-36 pt-7 border-t border-neutral-200/80">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="font-serif text-[1.3rem] tracking-[-0.01em]">UNIVENS</span>
            <p className="text-[11px] text-neutral-400 font-light tracking-wide">
              © {new Date().getFullYear()} Univens Growth Consultancy
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
