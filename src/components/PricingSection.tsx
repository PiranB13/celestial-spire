import { Check, ArrowRight, Gift, Phone } from 'lucide-react';
import { StaggerContainer, RevealItem } from './ScrollReveal';
import SectionHeading from './SectionHeading';
import { tiers, carePlans, addOns, formatGBP, offer } from '@/config/site';
import { useOfferLive } from '@/hooks/use-offer';

export default function PricingSection() {
  const offerLive = useOfferLive();
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="relative py-24 lg:py-32 bg-card border-y border-border">
      <div className="container-site">
        <SectionHeading
          eyebrow="Pricing"
          title={<span id="pricing-heading">Clear prices. <span className="text-serif-accent">No surprises.</span></span>}
          description="Every project gets a fixed quote in writing before we start. Redesigns cost the same as new builds — and we move your old content over for free."
        />

        <StaggerContainer className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {tiers.map((tier) => {
            const dark = tier.popular;
            return (
              <RevealItem key={tier.id} className="h-full">
                <article
                  className={`relative h-full rounded-3xl p-7 flex flex-col border ${
                    dark ? 'bg-ink text-primary-foreground border-ink' : 'bg-background border-border card-hover'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">{tier.name}</h3>
                    {dark && (
                      <p className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-[11px] font-semibold uppercase tracking-wider">
                        Most popular
                      </p>
                    )}
                  </div>
                  <p className="flex items-baseline gap-2">
                    {tier.from && <span className={`text-sm ${dark ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}>from</span>}
                    <span className="text-5xl font-semibold tracking-[-0.04em]">{formatGBP(tier.price)}</span>
                  </p>
                  <p className={`mt-1 text-sm ${dark ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}>{tier.timeline}</p>
                  <p className={`mt-5 text-[15px] leading-relaxed ${dark ? 'text-primary-foreground/80' : 'text-foreground/80'}`}>{tier.summary}</p>
                  <p className={`mt-3 text-xs ${dark ? 'text-primary-foreground/55' : 'text-muted-foreground'}`}>
                    Best for: {tier.bestFor}
                  </p>
                  <ul className={`mt-6 pt-6 space-y-3 mb-8 border-t ${dark ? 'border-primary-foreground/15' : 'border-border'}`}>
                    {tier.features.map((f) => (
                      <li key={f} className={`flex items-start gap-2.5 text-sm ${dark ? 'text-primary-foreground/85' : 'text-foreground/80'}`}>
                        <Check className="w-4 h-4 mt-0.5 shrink-0 text-accent" strokeWidth={2.5} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className={`mt-auto w-full ${dark ? 'btn-accent' : 'btn-ghost'}`}>
                    {tier.from ? 'Get a quote' : 'Start with ' + tier.name}
                    <span className="sr-only"> — {tier.name} package</span>
                  </a>
                </article>
              </RevealItem>
            );
          })}
        </StaggerContainer>

        {/* Care plans + add-ons */}
        <div className="mt-6 grid lg:grid-cols-[1.6fr_1fr] gap-5">
          <RevealItem>
            <div className="h-full rounded-3xl border border-border bg-background p-7 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
                <div>
                  <h3 className="text-xl font-semibold">Care plans <span className="text-muted-foreground font-normal text-base">— optional, monthly</span></h3>
                  <p className="text-sm text-muted-foreground mt-1">We keep your site online, secure and up to date, so you never have to think about it. Cancel any time.</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {carePlans.map((plan) => (
                  <div key={plan.name} className="rounded-2xl bg-card border border-border p-5">
                    <div className="flex items-baseline justify-between mb-4">
                      <p className="font-semibold">{plan.name}</p>
                      <p><span className="text-2xl font-semibold tracking-tight">{formatGBP(plan.price)}</span><span className="text-sm text-muted-foreground">/month</span></p>
                    </div>
                    <ul className="space-y-2">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-accent" strokeWidth={2.5} aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Website built by someone else?</span> We can look after that too —
                ask about a Care plan for your existing site.
              </p>
            </div>
          </RevealItem>

          <RevealItem>
            <div className="h-full flex flex-col gap-5">
              <div className="rounded-3xl border border-border bg-background p-7">
                <h3 className="text-xl font-semibold mb-4">Add-ons</h3>
                <ul className="space-y-4">
                  {addOns.map((a) => (
                    <li key={a.name} className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium">{a.name}</p>
                        <p className="text-sm text-muted-foreground">{a.description}</p>
                      </div>
                      <p className="font-semibold whitespace-nowrap">+{formatGBP(a.price)}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="group flex-1 rounded-3xl bg-accent text-accent-foreground p-7 flex flex-col justify-between gap-4 hover:brightness-110 transition">
                {offerLive ? <Gift className="w-6 h-6" aria-hidden="true" /> : <Phone className="w-6 h-6" aria-hidden="true" />}
                <p className="text-lg font-semibold leading-snug">
                  {offerLive ? offer.short : 'Not sure which package fits? Tell us what you need and we’ll recommend one — honestly.'}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  {offerLive ? 'Book your slot' : 'Get a free quote'} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </div>
          </RevealItem>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-10">
          Prices exclude domain name costs (usually about £10 a year). 50% deposit to book, 50% at launch.{' '}
          <a href="/guides/build-vs-hire" className="text-foreground underline underline-offset-4 hover:text-accent">
            DIY website or hire a pro? Read the guide
          </a>
          .
        </p>
      </div>
    </section>
  );
}
