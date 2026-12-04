import { useState } from 'react';
import { Plus } from 'lucide-react';
import { RevealItem, StaggerContainer } from './ScrollReveal';
import SectionHeading from './SectionHeading';
import { faqs } from '@/config/faqs';
import { site } from '@/config/site';

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div className="border-b border-border">
      <h3>
        <button
          id={buttonId}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panelId}
          className="w-full py-6 flex items-center justify-between gap-6 text-left group"
        >
          <span className="text-lg font-medium leading-snug group-hover:text-foreground/70 transition-colors">{q}</span>
          <span
            className={`w-9 h-9 rounded-full border border-border flex items-center justify-center shrink-0 transition-all duration-300 ${
              open ? 'bg-ink text-primary-foreground border-ink rotate-45' : 'group-hover:border-foreground/40'
            }`}
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-all duration-300 ease-in-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="pb-6 pr-14 text-muted-foreground leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative py-24 lg:py-32">
      <div className="container-site grid lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-20">
        <div className="lg:sticky lg:top-28 self-start">
          <SectionHeading
            eyebrow="FAQ"
            title={<span id="faq-heading">Questions, <span className="text-serif-accent">answered.</span></span>}
            description={
              <>
                Anything else? Call or text{' '}
                <a href={`tel:${site.phone.href}`} className="text-foreground underline underline-offset-4 whitespace-nowrap">{site.phone.display}</a>{' '}
                or <a href="#contact" className="text-foreground underline underline-offset-4">send a message</a>.
              </>
            }
            align="left"
          />
        </div>

        <StaggerContainer className="border-t border-border" staggerDelay={0.05}>
          {faqs.map((item, i) => (
            <RevealItem key={item.q}>
              <FAQItem q={item.q} a={item.a} index={i} />
            </RevealItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
