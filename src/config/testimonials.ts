/**
 * Client testimonials.
 *
 * ONLY add a quote here once the client has written or approved the exact wording
 * and agreed to it being published with their name. Invented or "polished beyond
 * what they said" reviews are illegal under the DMCC Act 2024 (fake reviews are a
 * banned practice; the CMA can fine up to 10% of turnover).
 *
 * The Testimonials section stays hidden while this list is empty.
 */
export type Testimonial = {
  quote: string;
  name: string; // e.g. "Dan S."
  role: string; // e.g. "Founder, Growing Futures Cornwall"
  project?: string; // optional: which piece of work it relates to
  approvedOn: string; // ISO date the client approved the wording — keep for your records
};

export const testimonials: Testimonial[] = [];
