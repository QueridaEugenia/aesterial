import Link from "next/link";
import type { LandingCopy, Language } from "./copy";
import { CtaLink } from "./CtaLink";
import { LanguageToggle } from "./LanguageToggle";

const navItems = [
  { href: "#problem", key: "problem" },
  { href: "#solution", key: "solution" },
  { href: "#how-it-works", key: "howItWorks" },
  { href: "#audience", key: "audience" },
] as const;

export function LandingHeader({
  copy,
  language,
  onLanguageChange,
}: {
  copy: LandingCopy["header"];
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-outline/50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <img
            src="/aesterial-logo.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain ring-1 ring-outline/60"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-[-0.01em]">
              {copy.brand}
            </span>
            <span className="text-xs text-muted">{copy.brandSub}</span>
          </span>
        </Link>

        <nav
          aria-label={copy.navLabel}
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition hover:text-foreground"
            >
              {copy.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle
            language={language}
            label={copy.languageLabel}
            onChange={onLanguageChange}
          />
          <span className="hidden sm:block">
            <CtaLink href="/dashboard" size="sm">
              {copy.cta}
            </CtaLink>
          </span>
          <span className="sm:hidden">
            <CtaLink href="/dashboard" size="sm">
              {copy.ctaShort}
            </CtaLink>
          </span>
        </div>
      </div>
    </header>
  );
}
