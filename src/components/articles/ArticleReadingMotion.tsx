"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { RevealMask } from "@/components/motion/RevealMask";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import { PlayerSpreadReveal } from "@/components/player/PlayerSpreadMotion";

export function ArticleHeroMotion({ children }: { children: ReactNode }) {
  return (
    <RevealMask>
      <StaggerChildren className="space-y-6">{children}</StaggerChildren>
    </RevealMask>
  );
}

export function ArticleSectionMotion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <PlayerSpreadReveal className={className}>{children}</PlayerSpreadReveal>
  );
}

const relatedLinks = [
  { href: "/", label: "Full salary table →" },
  { href: "/articles", label: "All articles →" },
  { href: "/expiring", label: "Expiring contracts →" },
] as const;

export function ArticleRelatedLinksMotion() {
  return (
    <ArticleSectionMotion>
      <nav aria-label="Related pages">
        <StaggerChildren className="flex flex-wrap gap-4 text-sm font-medium">
          {relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-emerald-700 hover:underline dark:text-emerald-400"
            >
              {link.label}
            </Link>
          ))}
        </StaggerChildren>
      </nav>
    </ArticleSectionMotion>
  );
}