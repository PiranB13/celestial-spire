import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TrustBar from '@/components/TrustBar';
import ServicesSection from '@/components/ServicesSection';
import ProcessSection from '@/components/ProcessSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import PortfolioSection from '@/components/PortfolioSection';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { site, tiers } from '@/config/site';
import { faqs } from '@/config/faqs';

const pageUrl = `${site.url}/`;
const title = `${site.name} — Websites, Redesigns & Custom Software for UK Businesses`;
const description =
  'New websites, redesigns and custom software — booking systems, online shops and client portals — for UK small businesses. Fixed prices from £395, most sites live in 1–3 weeks.';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const serviceSchemas = tiers.map((t) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: `${t.name} — ${site.name}`,
  description: t.summary,
  provider: { '@id': `${site.url}/#organization` },
  areaServed: 'GB',
  offers: { '@type': 'Offer', price: String(t.price), priceCurrency: 'GBP' },
}));

const Index = () => {
  return (
    <div className="min-h-dvh bg-background text-foreground overflow-x-clip">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:image" content={`${site.url}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${site.url}/og-image.png`} />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        {serviceSchemas.map((s, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
        ))}
      </Helmet>
      <Navbar />
      <main id="main">
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ProcessSection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
