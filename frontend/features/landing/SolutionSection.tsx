import type { LandingCopy } from "./copy";

export function SolutionSection({ copy }: { copy: LandingCopy["solution"] }) {
  return (
    <section
      id="solution"
      className="scroll-mt-20 border-t border-outline/50 py-24 md:py-32"
    >
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
            {copy.eyebrow}
          </p>
          <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            {copy.title}
          </h2>
          <div className="mt-6 flex max-w-xl flex-col gap-4 text-pretty leading-relaxed text-muted">
            {copy.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-outline/70 bg-surface/40 p-6 md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
            {copy.panelEyebrow}
          </p>
          <h3 className="mt-3 text-xl font-semibold tracking-[-0.01em]">
            {copy.panelTitle}
          </h3>
          <ul className="mt-6 flex flex-col gap-3.5">
            {copy.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex gap-3 text-sm leading-relaxed text-muted md:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
