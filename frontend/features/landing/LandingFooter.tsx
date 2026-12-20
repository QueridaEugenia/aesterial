import Link from "next/link";
import type { LandingCopy } from "./copy";

export function LandingFooter({ copy }: { copy: LandingCopy["footer"] }) {
  return (
    <footer className="border-t border-outline/60">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-6 py-10 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-3">
          <img
            src="/aesterial-logo.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain ring-1 ring-outline/60"
          />
          <div>
            <p className="text-base font-bold tracking-[-0.01em]">
              {copy.brand}
            </p>
            <p className="mt-1 max-w-xs text-sm leading-relaxed text-muted">
              {copy.tagline}
            </p>
          </div>
        </div>

        <nav
          aria-label={copy.navLabel}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted"
        >
          <Link href="/dashboard" className="transition hover:text-foreground">
            {copy.dashboard}
          </Link>
          <a
            href="https://github.com/QueridaEugenia/aesterial"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-foreground"
          >
            {copy.github}
          </a>
        </nav>
      </div>

      <div className="border-t border-outline/40">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 px-6 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.disclaimer}</p>
          <p className="font-mono tracking-[0.02em]">{copy.note}</p>
        </div>
      </div>
    </footer>
  );
}
