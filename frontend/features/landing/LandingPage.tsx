"use client";

import { useEffect, useState } from "react";
import { copy, type Language } from "./copy";
import { LandingHeader } from "./LandingHeader";
import { HeroSection } from "./HeroSection";
import { ProblemSection } from "./ProblemSection";
import { SolutionSection } from "./SolutionSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { AudienceSection } from "./AudienceSection";
import { ClosingCta } from "./ClosingCta";
import { LandingFooter } from "./LandingFooter";

export function LandingPage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;

    return () => {
      document.documentElement.lang = "en";
    };
  }, [language]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader
        copy={t.header}
        language={language}
        onLanguageChange={setLanguage}
      />
      <main>
        <HeroSection copy={t.hero} />
        <ProblemSection copy={t.problem} />
        <SolutionSection copy={t.solution} />
        <HowItWorksSection copy={t.howItWorks} />
        <AudienceSection copy={t.audience} />
        <ClosingCta copy={t.cta} />
      </main>
      <LandingFooter copy={t.footer} />
    </div>
  );
}
