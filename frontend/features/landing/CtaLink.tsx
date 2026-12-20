import Link from "next/link";
import type { ReactNode } from "react";

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  className?: string;
};

const variantStyles: Record<NonNullable<CtaLinkProps["variant"]>, string> = {
  primary:
    "border border-primary/70 bg-primary text-on-primary shadow-[0_0_18px_rgba(137,206,255,0.18)] hover:bg-[#c9e6ff]",
  secondary:
    "border border-outline bg-surface-high text-foreground hover:bg-surface-highest",
};

const sizeStyles: Record<NonNullable<CtaLinkProps["size"]>, string> = {
  md: "px-5 py-2.5 text-sm",
  sm: "px-3.5 py-1.5 text-xs",
};

export function CtaLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: CtaLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-lg font-mono font-medium tracking-[0.02em] transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
