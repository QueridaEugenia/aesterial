import type { LandingCopy } from "./copy";

export function ProblemSection({ copy }: { copy: LandingCopy["problem"] }) {
  return (
    <section
      id="problem"
      className="scroll-mt-20 border-t border-outline/50 py-24 md:py-32"
    >
      <div className="mx-auto grid w-full max-w-[1200px] gap-14 px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
            {copy.eyebrow}
          </p>
          <h2 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted">
            {copy.intro}
          </p>
        </div>

        <ul className="flex flex-col">
          {copy.items.map((item) => (
            <li
              key={item.title}
              className="border-t border-outline/60 py-6 first:border-t-0 first:pt-0 last:pb-0"
            >
              <h3 className="text-lg font-medium tracking-[-0.01em]">
                {item.title}
              </h3>
              <p className="mt-2 max-w-lg text-pretty leading-relaxed text-muted">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
