import { ArrowUpRight } from 'lucide-react';
import { StaggerContainer, RevealItem } from './ScrollReveal';
import SectionHeading from './SectionHeading';

import prpImg from '@/assets/portfolio-parentratedprovision.webp';
import rugbyconnectImg from '@/assets/portfolio-rugbyconnect.webp';
import growingfuturesImg from '@/assets/portfolio-growingfutures.webp';
import sensorycoveImg from '@/assets/portfolio-sensorycove.webp';
import serenityImg from '@/assets/portfolio-serenity.webp';

type Project = {
  title: string;
  kind: string;
  description: string;
  url: string | null;
  tags: string[];
  image: string;
  alt: string;
};

const featured: Project = {
  title: 'Parent Rated Provision',
  kind: 'Custom software · Review platform',
  description:
    'A UK-wide directory where families, schools and local authorities find tutors, alternative provision, SEND support and mentoring — rated by parents. Searchable listings, moderated reviews, a three-level provider verification scheme and a provider login area.',
  url: 'https://www.parentratedprovision.com',
  tags: ['Directory & search', 'Moderated reviews', 'Provider accounts', 'Verification badges'],
  image: prpImg,
  alt: 'Parent Rated Provision homepage with a provider search and the trust centre verification levels',
};

const projects: Project[] = [
  {
    title: 'Growing Futures Cornwall',
    kind: 'Website',
    description:
      'A warm, image-led website for an alternative provision and mentoring provider, with a staff login area and clear routes in for families, schools and local authorities.',
    url: 'https://growingfuturescornwall.com',
    tags: ['Education', 'Staff portal'],
    image: growingfuturesImg,
    alt: 'Growing Futures Cornwall website hero with Cornish coastline photography',
  },
  {
    title: 'Sensory Cove',
    kind: 'Website & bookings',
    description:
      'A calm, accessibility-first site for a purpose-built sensory room supporting children and adults with ASD and SEMH needs — with online booking and memberships.',
    url: 'https://sensorycove.co.uk',
    tags: ['Accessibility', 'Online booking'],
    image: sensorycoveImg,
    alt: 'Sensory Cove website homepage with booking buttons',
  },
  {
    title: 'RugbyConnect',
    kind: 'Web platform',
    description:
      'A recruitment platform connecting amateur and semi-pro rugby players, coaches and clubs across the UK, with player profiles, club listings and enquiry forms.',
    url: null,
    tags: ['Sport', 'User profiles'],
    image: rugbyconnectImg,
    alt: 'RugbyConnect platform homepage: connect rugby talent with opportunity',
  },
  {
    title: 'Serenity Hypnotherapy',
    kind: 'Mobile web app',
    description:
      'A wellbeing app with session booking, an audio library and simple progress tracking. No ads, no algorithm — just the sessions clients signed up for.',
    url: null,
    tags: ['Wellbeing', 'Audio library'],
    image: serenityImg,
    alt: 'Serenity Hypnotherapy app shown on a phone screen',
  },
];

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 list-none">
      {tags.map((t) => (
        <li key={t} className="px-3 py-1 rounded-full text-xs bg-secondary text-foreground/75">{t}</li>
      ))}
    </ul>
  );
}

function TitleLink({ project, className }: { project: Project; className: string }) {
  return (
    <h3 className={className}>
      {project.url ? (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">
          {project.title}
          <span className="sr-only"> (opens the live site in a new tab)</span>
        </a>
      ) : (
        project.title
      )}
    </h3>
  );
}

export default function PortfolioSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="relative py-24 lg:py-32 bg-card border-y border-border">
      <div className="container-site">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title={<span id="work-heading">Real projects for <span className="text-serif-accent">real businesses.</span></span>}
            description="Live websites and software we’ve designed and built. Click through and have a look around."
            align="left"
          />
        </div>

        {/* Featured */}
        <RevealItem>
          <article className="group relative grid lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-12 items-center rounded-3xl bg-background border border-border p-4 sm:p-6 lg:p-8 card-hover">
            <div className="browser">
              <div className="browser-bar"><span /><span /><span /></div>
              <img src={featured.image} alt={featured.alt} width={1440} height={900} loading="lazy" decoding="async" className="block w-full aspect-[16/10] object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]" />
            </div>
            <div className="px-2 pb-4 lg:p-0">
              <p className="text-sm text-muted-foreground mb-3">{featured.kind}</p>
              <TitleLink project={featured} className="text-3xl lg:text-4xl font-semibold mb-4" />
              <p className="text-muted-foreground leading-relaxed mb-6">{featured.description}</p>
              <Tags tags={featured.tags} />
              <p className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold border-b border-foreground/30 pb-0.5 group-hover:border-foreground transition-colors" aria-hidden="true">
                Visit the live site <ArrowUpRight className="w-4 h-4" />
              </p>
            </div>
          </article>
        </RevealItem>

        <StaggerContainer className="mt-5 grid md:grid-cols-2 gap-5" staggerDelay={0.1}>
          {projects.map((p) => (
            <RevealItem key={p.title} className="h-full">
              <article className="group relative h-full rounded-3xl bg-background border border-border p-4 sm:p-5 card-hover flex flex-col">
                <div className="overflow-hidden rounded-2xl border border-foreground/10">
                  <img src={p.image} alt={p.alt} width={1200} height={750} loading="lazy" decoding="async" className="block w-full aspect-[16/10] object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="px-2 pt-6 pb-2 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <TitleLink project={p} className="text-xl font-semibold" />
                    {p.url && <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" aria-hidden="true" />}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{p.kind}</p>
                  <p className="text-[15px] text-foreground/75 leading-relaxed mb-5">{p.description}</p>
                  <div className="mt-auto"><Tags tags={p.tags} /></div>
                </div>
              </article>
            </RevealItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
