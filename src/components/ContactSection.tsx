import { ArrowRight, Mail, Phone, Loader2, CheckCircle2, CalendarDays } from 'lucide-react';
import { useState } from 'react';
import { z } from 'zod';
import { RevealItem } from './ScrollReveal';
import { toast } from '@/hooks/use-toast';
import { site, budgetOptions } from '@/config/site';

// Field names match the send-contact-email function — keep them in sync.
const contactSchema = z.object({
  name: z.string().trim().min(1, 'Please add your name').max(100),
  email: z.string().trim().email('Please check your email address').max(255),
  industry: z.string().trim().max(100).optional(),
  budget: z.string().trim().max(50).optional(),
  message: z.string().trim().max(1000).optional(),
});

const inputClasses =
  'w-full px-4 py-3.5 rounded-xl bg-primary-foreground/[0.06] border border-primary-foreground/15 text-primary-foreground text-[15px] placeholder:text-primary-foreground/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all';

const labelClasses = 'block text-sm font-medium text-primary-foreground/80 mb-2';

const emptyForm = { name: '', email: '', industry: '', budget: '', message: '' };

export default function ContactSection() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      toast({ title: 'Please check your details', description: parsed.error.issues[0].message, variant: 'destructive' });
      return;
    }
    setSubmitting(true);
    try {
      const budgetLabel = budgetOptions.find((o) => o.value === parsed.data.budget)?.label ?? parsed.data.budget;
      // Loaded on demand so the Supabase client stays out of the main bundle
      const { supabase } = await import('@/integrations/supabase/client');
      const { error } = await supabase.functions.invoke('send-contact-email', { body: { ...parsed.data, budget: budgetLabel || undefined } });
      if (error) throw error;
      setSubmitted(true);
      setForm(emptyForm);
    } catch (err) {
      console.error(err);
      toast({ title: 'That didn’t send', description: `Please try again, or call ${site.phone.display}.`, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 lg:py-32 bg-ink text-primary-foreground overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-accent/20 blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="relative container-site grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-20">
        <RevealItem>
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow !text-primary-foreground/60">Get a quote</p>
            <h2 id="contact-heading" className="text-[2.4rem] leading-[1.03] sm:text-5xl lg:text-[3.8rem] font-semibold mt-5 mb-6">
              Let’s build something <span className="text-serif-accent text-accent">you’re proud of.</span>
            </h2>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-md">
              Tell us a bit about your business. You’ll get a reply within one working day with honest advice,
              a fixed price and a launch date. No obligation, no hard sell.
            </p>

            <ul className="mt-10 space-y-3">
              <li>
                <a href={`tel:${site.phone.href}`} className="group inline-flex items-center gap-4 text-lg hover:text-accent transition-colors">
                  <span className="w-11 h-11 rounded-full border border-primary-foreground/20 flex items-center justify-center group-hover:border-accent transition-colors">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-4 text-lg hover:text-accent transition-colors">
                  <span className="w-11 h-11 rounded-full border border-primary-foreground/20 flex items-center justify-center group-hover:border-accent transition-colors">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  Email us
                </a>
              </li>
              {site.bookingUrl && (
                <li>
                  <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-4 text-lg hover:text-accent transition-colors">
                    <span className="w-11 h-11 rounded-full border border-primary-foreground/20 flex items-center justify-center group-hover:border-accent transition-colors">
                      <CalendarDays className="w-4 h-4" aria-hidden="true" />
                    </span>
                    Book a 15-minute call
                  </a>
                </li>
              )}
            </ul>
          </div>
        </RevealItem>

        <RevealItem>
          {submitted ? (
            <div className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/[0.04] p-8 lg:p-10 text-center" role="status">
              <CheckCircle2 className="w-12 h-12 text-accent mx-auto mb-5" aria-hidden="true" />
              <h3 className="text-2xl font-semibold mb-3">Thanks — that’s with us.</h3>
              <p className="text-primary-foreground/70 max-w-sm mx-auto">
                You’ll hear back within one working day. If it’s urgent, call {site.phone.display}.
              </p>
              {site.bookingUrl && (
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-accent mt-8">
                  Skip the wait — book a call now <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <button type="button" onClick={() => setSubmitted(false)} className="block mx-auto mt-6 text-sm text-primary-foreground/60 underline underline-offset-4 hover:text-primary-foreground">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/[0.04] p-6 sm:p-8 lg:p-10" noValidate>
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="contact-name" className={labelClasses}>Your name</label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={update('name')} maxLength={100} className={inputClasses} placeholder="Jane Smith" />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClasses}>Email</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update('email')} maxLength={255} className={inputClasses} placeholder="jane@yourbusiness.co.uk" />
                </div>
              </div>
              <div className="mb-5">
                <label htmlFor="contact-industry" className={labelClasses}>
                  Business name or current website <span className="text-primary-foreground/45 font-normal">(optional)</span>
                </label>
                <input id="contact-industry" name="industry" type="text" autoComplete="organization" value={form.industry} onChange={update('industry')} maxLength={100} className={inputClasses} placeholder="e.g. Smith’s Bakery or smithsbakery.co.uk" />
              </div>
              <div className="mb-5">
                <label htmlFor="contact-budget" className={labelClasses}>What are you thinking?</label>
                <div className="relative">
                  <select id="contact-budget" name="budget" value={form.budget} onChange={update('budget')} className={`${inputClasses} appearance-none pr-10 [&>option]:text-foreground`}>
                    <option value="">Choose a package (optional)</option>
                    {budgetOptions.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground/50" aria-hidden="true">▾</span>
                </div>
              </div>
              <div className="mb-7">
                <label htmlFor="contact-message" className={labelClasses}>
                  Tell us about the project <span className="text-primary-foreground/45 font-normal">(optional)</span>
                </label>
                <textarea id="contact-message" name="message" rows={4} value={form.message} onChange={update('message')} maxLength={1000} className={`${inputClasses} resize-none`} placeholder="What do you need, and is there a date you’re working towards?" />
              </div>
              <button type="submit" disabled={submitting} className="btn-accent w-full !py-4 text-[15px] disabled:opacity-70">
                {submitting ? (
                  <><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Sending…</>
                ) : (
                  <>Get my free quote <ArrowRight className="w-4 h-4" aria-hidden="true" /></>
                )}
              </button>
              <p className="text-center text-xs text-primary-foreground/50 mt-4">
                Reply within one working day · No obligation · We never share your details
              </p>
            </form>
          )}
        </RevealItem>
      </div>
    </section>
  );
}
