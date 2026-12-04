import Logo from '@/components/Logo';
import { site } from '@/config/site';

const serviceLinks = [
  { label: 'New websites', href: '/#services' },
  { label: 'Website redesigns', href: '/#services' },
  { label: 'Custom software', href: '/#services' },
  { label: 'Care plans', href: '/#pricing' },
];

const companyLinks = [
  { label: 'Our work', href: '/#work' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'How it works', href: '/#process' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'DIY vs. hiring a pro', href: '/guides/build-vs-hire' },
];

const Footer = () => (
  <footer className="bg-ink text-primary-foreground border-t border-primary-foreground/10">
    <div className="container-site pt-16 pb-10">
      <div className="grid sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] gap-10 mb-16">
        <div>
          <Logo inverted />
          <p className="mt-5 text-sm text-primary-foreground/60 leading-relaxed max-w-xs">
            Websites, redesigns and custom software for UK small businesses. Fixed prices, plain English, built properly.
          </p>
        </div>

        <nav aria-label="Services">
          <h2 className="text-sm font-semibold mb-4">Services</h2>
          <ul className="space-y-2.5">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-sm font-semibold mb-4">Company</h2>
          <ul className="space-y-2.5">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold mb-4">Talk to us</h2>
          <ul className="space-y-2.5 text-sm">
            <li><a href={`tel:${site.phone.href}`} className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">{site.phone.display}</a></li>
            <li><a href={`mailto:${site.email}`} className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Email us</a></li>
            <li className="pt-3"><a href="/#contact" className="btn-light !py-2.5 !px-5">Get a free quote</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-primary-foreground/45">
        <p>© {new Date().getFullYear()} {site.name} All rights reserved.</p>
        <p>Designed and built in the UK.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
