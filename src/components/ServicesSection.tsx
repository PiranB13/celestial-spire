import { ArrowUpRight, LayoutTemplate, RefreshCcw, Boxes } from 'lucide-react';
import { StaggerContainer, RevealItem } from './ScrollReveal';
import SectionHeading from './SectionHeading';

const services = [
  {
    icon: LayoutTemplate,
    number: '01',
    title: 'New websites',
    description:
      'Starting from scratch? We plan the pages, write or polish the words, design it around your business and build it to load fast and rank on Google.',
    features: ['Custom design — never a template', 'Edit it yourself afterwards', 'Google-ready from day one', 'Contact forms that actually arrive'],
    from: 'From £395',
  },
  {
    icon: RefreshCcw,
    number: '02',
    title: 'Website redesigns',
    description:
      'Site looking dated, slow, or not bringing in enquiries? We rebuild it properly, move your content across and keep your Google rankings intact.',
    features: ['Free review of your current site', 'Content and pages moved over', 'Redirects so you keep your rankings', 'Faster, clearer, more enquiries'],
    from: 'From £395',
  },
  {
    icon: Boxes,
    number: '03',
    title: 'Custom software',
    description:
      'When off-the-shelf tools don’t fit: booking systems, online shops, client portals, directories and dashboards — built around how you actually work.',
    features: ['Logins, roles and secure data', 'Card payments and bookings', 'Connects to the tools you use', 'No per-user platform fees'],
    from: 'From £1,495',
  },
];

const sectors = ['Education & SEN', 'Health & wellbeing', 'Sport & clubs', 'Trades & local services', 'Charities & community', 'Shops & hospitality'];

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="relative py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="What we do"
          title={<span id="services-heading">Three things, <span className="text-serif-accent">done really well.</span></span>}
          description="Whether you need your first website, a better one, or software that takes admin off your plate — it’s designed, built and supported by the same person."
          align="left"
        />

        <StaggerContainer className="grid md:grid-cols-3 gap-5">
          {services.map((s) => (
            <RevealItem key={s.title} className="h-full">
              <article className="group glass card-hover rounded-3xl p-7 lg:p-8 h-full flex flex-col">
                <div className="flex items-center justify-between mb-10">
                  <span className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
                    <s.icon className="w-5 h-5 text-foreground" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-muted-foreground tabular-nums">{s.number}</span>
                </div>
                <h3 className="text-2xl font-semibold mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{s.description}</p>
                <ul className="space-y-2.5 mb-8">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/80">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                  <span className="text-sm font-semibold">{s.from}</span>
                  <a href="#pricing" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    See pricing <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    <span className="sr-only"> for {s.title.toLowerCase()}</span>
                  </a>
                </div>
              </article>
            </RevealItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4">
          <p className="text-sm text-muted-foreground shrink-0">Sectors we know well:</p>
          <ul className="flex flex-wrap gap-2 list-none">
            {sectors.map((s) => (
              <li key={s} className="px-3.5 py-1.5 rounded-full border border-border bg-card text-sm text-foreground/80">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
