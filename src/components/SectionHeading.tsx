import { type ReactNode } from 'react';
import { StaggerContainer, RevealItem } from './ScrollReveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  inverted?: boolean;
}

export default function SectionHeading({ eyebrow, title, description, align = 'center', inverted = false }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <StaggerContainer className={`mb-14 lg:mb-16 ${centered ? 'text-center' : 'max-w-3xl'}`}>
      <RevealItem>
        <p className={`eyebrow ${inverted ? '!text-primary-foreground/60' : ''}`}>{eyebrow}</p>
      </RevealItem>
      <RevealItem>
        <h2 className="text-[2.2rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem] font-semibold mt-5 mb-5">{title}</h2>
      </RevealItem>
      {description && (
        <RevealItem>
          <p
            className={`text-lg leading-relaxed ${centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'} ${
              inverted ? 'text-primary-foreground/70' : 'text-muted-foreground'
            }`}
          >
            {description}
          </p>
        </RevealItem>
      )}
    </StaggerContainer>
  );
}
