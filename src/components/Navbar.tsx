import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '@/components/Logo';
import { offer } from '@/config/site';
import { useOfferLive } from '@/hooks/use-offer';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const offerLive = useOfferLive();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="fixed top-0 inset-x-0 z-50">
        {offerLive && (
          <a
            href="#contact"
            className={`block bg-ink text-primary-foreground text-center text-xs sm:text-[13px] px-4 transition-all duration-300 overflow-hidden ${
              scrolled ? 'max-h-0 py-0' : 'max-h-20 py-2.5'
            }`}
          >
            <span className="text-accent font-semibold">Christmas booking:</span>{' '}
            <span className="text-primary-foreground/85">{offer.short}</span>{' '}
            <span className="underline underline-offset-2 whitespace-nowrap">Claim it</span>
          </a>
        )}
        <div
          className={`transition-all duration-300 ${
            scrolled || mobileOpen ? 'glass-strong border-b border-border shadow-[0_8px_30px_-20px_rgba(15,17,22,0.3)]' : 'bg-transparent border-b border-transparent'
          }`}
        >
          <nav aria-label="Main navigation" className="container-site">
            <div className="flex items-center justify-between h-16 lg:h-[72px]">
              <Logo />

              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="px-3.5 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-full"
                  >
                    {link.label}
                  </a>
                ))}
                <a href="#contact" className="btn-primary ml-3 !py-2.5 !px-5 group">
                  Get a quote
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden text-foreground p-2 -mr-2"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </div>
          </nav>

          {mobileOpen && (
            <div id="mobile-menu" className="md:hidden border-t border-border animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="container-site py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-3 text-base text-foreground hover:bg-secondary rounded-xl transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-primary mt-2">
                  Get a free quote
                </a>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
