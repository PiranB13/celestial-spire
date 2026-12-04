import { site } from '@/config/site';

interface LogoProps {
  className?: string;
  showText?: boolean;
  /** Use on dark backgrounds */
  inverted?: boolean;
}

export function LogoMark({ inverted = false, className = '' }: { inverted?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={`w-9 h-9 shrink-0 ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="11" fill={inverted ? 'hsl(var(--paper))' : 'hsl(var(--ink))'} />
      <path
        d="M14 29V11h7.2c4.1 0 6.8 2.4 6.8 6.1s-2.7 6.1-6.8 6.1H17.6"
        fill="none"
        stroke={inverted ? 'hsl(var(--ink))' : 'hsl(var(--paper))'}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28.5" cy="28.5" r="2.6" fill="hsl(var(--accent))" />
    </svg>
  );
}

const Logo = ({ className = '', showText = true, inverted = false }: LogoProps) => (
  <a
    href="/"
    className={`inline-flex items-center gap-2.5 shrink-0 ${inverted ? 'text-primary-foreground' : 'text-foreground'} ${className}`}
    aria-label={`${site.name} — home`}
  >
    <LogoMark inverted={inverted} />
    {showText && (
      <span className="text-[1.05rem] sm:text-lg font-semibold tracking-[-0.03em] leading-none whitespace-nowrap">
        Piran’s <span className="text-serif-accent text-[1.2em]">Web</span> Co.
      </span>
    )}
  </a>
);

export default Logo;
