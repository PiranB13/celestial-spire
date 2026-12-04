import { StaggerContainer, RevealItem } from './ScrollReveal';
import SectionHeading from './SectionHeading';

const steps = [
  {
    title: 'Free 15-minute call',
    description: 'You tell us about the business and what you need. We tell you honestly what it’ll take — even if that’s “you don’t need us yet”.',
    when: 'Day 1',
  },
  {
    title: 'Fixed quote & plan',
    description: 'A written scope, a fixed price and a launch date. Pay a 50% deposit to book your slot. No hourly billing, no surprise invoices.',
    when: 'Within 1 working day',
  },
  {
    title: 'Design & build',
    description: 'You see the design early and give feedback before we build. Then regular previews, so you always know where things are.',
    when: '1–3 weeks',
  },
  {
    title: 'Launch & look after',
    description: 'We test on real phones and browsers, go live, connect Google, and show you how to make changes. Support is included after launch.',
    when: 'Launch day',
  },
];

const reasons = [
  { title: 'One person, start to finish', body: 'No account managers or handoffs. The person you talk to is the person designing and building it.' },
  { title: 'Plain English', body: 'No jargon, no upsell pressure. If a cheaper option fits you better, we’ll say so.' },
  { title: 'You own it all', body: 'Your domain, your content, your code. If you ever leave, everything comes with you.' },
  { title: 'Built to be found', body: 'Fast pages, proper SEO set-up and Google Business Profile help come as standard.' },
];

export default function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-heading" className="relative py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="How it works"
          title={<span id="process-heading">From first call to launch, <span className="text-serif-accent">without the faff.</span></span>}
          description="A clear, four-step process. You’ll spend a few hours on it in total — the rest is on us."
          align="left"
        />

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-3xl overflow-hidden">
          {steps.map((step, i) => (
            <RevealItem key={step.title} className="h-full">
              <article className="bg-card h-full p-7 lg:p-8 flex flex-col">
                <div className="flex items-baseline justify-between mb-10">
                  <span className="text-serif-accent text-5xl text-accent leading-none">{i + 1}</span>
                  <span className="text-xs text-muted-foreground">{step.when}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">{step.description}</p>
              </article>
            </RevealItem>
          ))}
        </StaggerContainer>

        {/* Why us */}
        <div className="mt-20 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-start">
          <RevealItem>
            <div className="rounded-3xl bg-ink text-primary-foreground p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-8">
                {/* Swap this monogram for a real headshot: it is the single biggest trust boost on the page */}
                <span className="w-16 h-16 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center text-serif-accent text-3xl" aria-hidden="true">P</span>
                <div>
                  <p className="font-semibold text-lg">Piran</p>
                  <p className="text-sm text-primary-foreground/60">Founder, designer &amp; developer</p>
                </div>
              </div>
              <p className="text-2xl lg:text-[1.7rem] leading-snug tracking-[-0.02em]">
                “I started Piran’s Web Co. because small businesses deserve the same quality of website as the big players —
                <span className="text-serif-accent text-accent"> without agency prices or agency waffle.</span>”
              </p>
              <p className="mt-6 text-primary-foreground/70 leading-relaxed">
                I’ve built for education and SEN providers, wellbeing services, sports platforms and local businesses.
                You’ll have my mobile number, and you’ll always get a straight answer.
              </p>
            </div>
          </RevealItem>

          <StaggerContainer className="grid sm:grid-cols-2 gap-x-10 gap-y-10 lg:pt-4">
            {reasons.map((r) => (
              <RevealItem key={r.title}>
                <div className="border-t-2 border-foreground pt-5">
                  <h3 className="text-lg font-semibold mb-2">{r.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{r.body}</p>
                </div>
              </RevealItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
