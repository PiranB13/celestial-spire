import { ArrowRight, Check } from 'lucide-react';
import prpImg from '@/assets/portfolio-parentratedprovision.webp';
import gfcImg from '@/assets/portfolio-growingfutures.webp';
import scImg from '@/assets/portfolio-sensorycove.webp';
import { site } from '@/config/site';

const promises = ['Fixed price, agreed up front', 'Most sites live in 1–3 weeks', 'You own everything we build'];

function BrowserFrame({ src, alt, label, className = '', priority = false }: { src: string; alt: string; label: string; className?: string; priority?: boolean }) {
  return (
    <figure className={`browser ${className}`}>
      <div className="browser-bar">
        <span /><span /><span />
        <p className="ml-2 truncate text-[10px] sm:text-[11px] text-muted-foreground">{label}</p>
      </div>
      <img
        src={src}
        alt={alt}
        width={1440}
        height={900}
        className="block w-full aspect-[16/10] object-cover object-top"
        {...(priority
          ? // React 18 only passes the lowercase attribute through to the DOM
            ({ fetchpriority: 'high' } as Record<string, string>)
          : { loading: 'lazy' as const, decoding: 'async' as const })}
      />
    </figure>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-70 pointer-events-none" aria-hidden="true" />
      <div className="relative container-site pt-36 pb-16 sm:pt-40 lg:pt-44 lg:pb-24">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-12 items-center">
          {/* Copy — CSS animation so the prerendered HTML paints before JS loads */}
          <div className="animate-fade-up">
            <p className="eyebrow mb-6">{site.tagline}</p>

            <h1 id="hero-heading" className="text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem] font-semibold">
              New websites, redesigns <span className="text-serif-accent text-accent">&amp;</span> custom software —{' '}
              <span className="text-serif-accent">built properly.</span>
            </h1>

            <p className="mt-7 text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed">
              We design and build websites that make small businesses look as good as they are —
              plus the booking systems, online shops and client portals that save you hours every week.
              One fixed price. One person to talk to, start to finish.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <a href="#contact" className="btn-primary group !py-4 !px-7 text-[15px]">
                Get a free quote
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              {site.bookingUrl ? (
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-4 !px-7 text-[15px]">
                  Book a 15-minute call
                </a>
              ) : (
                <a href="#work" className="btn-ghost !py-4 !px-7 text-[15px]">
                  See our work
                </a>
              )}
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-foreground/80">
              {promises.map((p) => (
                <li key={p} className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-accent" strokeWidth={2.5} aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Real portfolio work, in normal document flow */}
          <a
            href="#work"
            aria-label="See our recent website and software projects"
            className="relative block animate-fade-up [animation-delay:150ms] [animation-fill-mode:both] pb-10 sm:pb-14 lg:pb-16"
          >
            <BrowserFrame
              src={prpImg}
              alt="Parent Rated Provision — a review and directory platform for UK families"
              label="parentratedprovision.com"
              className="relative z-20 w-[88%] sm:w-[82%] ml-auto"
              priority
            />
            <BrowserFrame
              src={gfcImg}
              alt="Growing Futures Cornwall — website for an alternative provision provider"
              label="growingfuturescornwall.com"
              className="absolute z-10 left-0 bottom-0 w-[58%] sm:w-[52%] -rotate-[2.5deg]"
            />
            <BrowserFrame
              src={scImg}
              alt="Sensory Cove — booking website for a sensory space in Cornwall"
              label="sensorycove.co.uk"
              className="absolute z-30 right-[4%] -bottom-2 w-[40%] sm:w-[36%] rotate-[2deg] hidden sm:block"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
