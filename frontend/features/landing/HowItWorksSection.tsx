"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { LandingCopy } from "./copy";

export function HowItWorksSection({
  copy,
}: {
  copy: LandingCopy["howItWorks"];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stepCount = copy.steps.length;

  const focusStep = (index: number) => {
    const next = (index + stepCount) % stepCount;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      focusStep(activeIndex + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      focusStep(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusStep(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusStep(stepCount - 1);
    }
  };

  return (
    <section
      id="how-it-works"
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

        <div className="mt-12 rounded-2xl border border-outline/70 bg-surface/40 p-4 sm:p-6 md:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
            <div
              role="tablist"
              aria-label={copy.title}
              onKeyDown={handleKeyDown}
              className="flex gap-2 overflow-x-auto pb-1 lg:w-64 lg:shrink-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
            >
              {copy.steps.map((step, index) => {
                const active = index === activeIndex;

                return (
                  <button
                    key={step.label}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    id={`how-step-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`how-step-panel-${index}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    className={`flex shrink-0 items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left font-mono text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 lg:w-full lg:px-4 lg:py-3 ${active
                        ? "border-primary/50 bg-primary/10 text-foreground"
                        : "border-transparent text-muted hover:bg-surface hover:text-foreground"
                      }`}
                  >
                    <span
                      className={`font-mono text-xs ${active ? "text-primary" : "text-muted/70"
                        }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{step.label}</span>
                  </button>
                );
              })}
            </div>

            {copy.steps.map((step, index) => (
              <div
                key={step.label}
                role="tabpanel"
                id={`how-step-panel-${index}`}
                aria-labelledby={`how-step-tab-${index}`}
                tabIndex={0}
                hidden={index !== activeIndex}
                className={`${index === activeIndex ? "flex" : "hidden"
                  } min-h-60 flex-1 flex-col justify-center border-t border-outline/50 pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0`}
              >
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                  {copy.stepLabel} {String(index + 1).padStart(2, "0")} /{" "}
                  {String(stepCount).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.01em] md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            ))}
        </div>

        <div className="mt-8 rounded-xl border border-outline/60 bg-background/60 px-5 py-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            {copy.noteTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {copy.note}
          </p>
        </div>
      </div>
    </div>
    </section>
  );
}
