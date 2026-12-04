import { Quote } from 'lucide-react';
import { StaggerContainer, RevealItem } from './ScrollReveal';
import SectionHeading from './SectionHeading';
import { testimonials } from '@/config/testimonials';

/** Renders nothing until there is at least one real, client-approved quote. */
export default function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  const cols = testimonials.length === 1 ? 'max-w-3xl mx-auto' : testimonials.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="relative py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="Kind words"
          title={<span id="testimonials-heading">From the people <span className="text-serif-accent">we’ve built for.</span></span>}
        />
        <StaggerContainer className={`grid gap-5 ${cols}`}>
          {testimonials.map((t) => (
            <RevealItem key={t.name + t.quote.slice(0, 20)} className="h-full">
              <figure className="h-full rounded-3xl border border-border bg-card p-7 lg:p-8 flex flex-col">
                <Quote className="w-7 h-7 text-accent mb-5" aria-hidden="true" />
                <blockquote className="text-lg leading-relaxed text-foreground/90 flex-1">“{t.quote}”</blockquote>
                <figcaption className="mt-6 pt-5 border-t border-border">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
