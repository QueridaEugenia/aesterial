import type { LandingCopy } from "./copy";
import { CtaLink } from "./CtaLink";
import { HeroAnimation } from "./HeroAnimation";

export function HeroSection({ copy }: { copy: LandingCopy["hero"] }) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-hidden px-6 pb-36 pt-16 md:pb-44 md:pt-24">
      <HeroAnimation />
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary md:text-sm">
          {copy.eyebrow}
        </p>
        <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-7xl">
          {copy.title}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted md:text-lg">
          {copy.subtitle}
        </p>
        <div className="mt-10 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
          <CtaLink href="/dashboard">{copy.primaryCta}</CtaLink>
          <CtaLink href="#how-it-works" variant="secondary">
            {copy.secondaryCta}
          </CtaLink>
        </div>
        <p className="mt-8 font-mono text-xs text-muted">{copy.note}</p>
      </div>
    </section>
  );
}
