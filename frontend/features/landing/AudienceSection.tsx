import type { LandingCopy } from "./copy";

export function AudienceSection({ copy }: { copy: LandingCopy["audience"] }) {
  return (
    <section
      id="audience"
      className="scroll-mt-20 border-t border-outline/50 py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
            {copy.eyebrow}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted">
            {copy.intro}
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {copy.items.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-outline/60 bg-surface/30 p-6 md:p-7"
            >
              <h3 className="text-lg font-medium tracking-[-0.01em]">
                {item.title}
              </h3>
              <p className="mt-2 max-w-lg text-pretty text-sm leading-relaxed text-muted md:text-base">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
