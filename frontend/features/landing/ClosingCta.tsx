import type { LandingCopy } from "./copy";
import { CtaLink } from "./CtaLink";

export function ClosingCta({ copy }: { copy: LandingCopy["cta"] }) {
  return (
    <section className="border-t border-outline/50 py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="relative overflow-hidden rounded-3xl border border-outline/70 bg-surface/30 px-6 py-16 text-center md:px-12 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(137,206,255,0.16),transparent_72%)]"
          />
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
              {copy.eyebrow}
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted md:text-lg">
              {copy.body}
            </p>
            <CtaLink href="/dashboard" className="mt-9">
              {copy.button}
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
