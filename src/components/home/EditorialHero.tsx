"use client";

import { m } from "framer-motion";
import { useCallback } from "react";
import { RevealMask } from "@/components/motion/RevealMask";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import { SITE_TAGLINE } from "@/lib/brand";
import { duration, easing, useReducedMotion } from "@/lib/motion";

type Props = {
  onPrimaryAction?: () => void;
};

export function EditorialHero({ onPrimaryAction }: Props) {
  const reduce = useReducedMotion();

  const handleCta = useCallback(() => {
    onPrimaryAction?.();
    const target = document.getElementById("salary-explore");
    const search = document.getElementById("salary-search");
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => {
      search?.focus({ preventScroll: true });
    }, reduce ? 0 : 320);
  }, [onPrimaryAction, reduce]);

  return (
    <RevealMask>
      <section className="max-w-2xl space-y-5" aria-labelledby="home-hero-title">
        <StaggerChildren className="space-y-3">
          <p className="eyebrow">Wage intelligence</p>
          <h1 id="home-hero-title" className="display">
            Football player <em>salaries</em> 2026
          </h1>
          <p className="lede">{SITE_TAGLINE}</p>
          <p className="copy-small">
            Pick a league, then open any player for sources and contract detail.
          </p>
        </StaggerChildren>
        <m.div
          initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: reduce ? 0 : 0.28,
            duration: duration.base,
            ease: easing.outExpo,
          }}
        >
          <button
            type="button"
            onClick={handleCta}
            className="inline-flex min-h-11 min-w-[11rem] items-center justify-center rounded-lg bg-emerald-800 px-6 py-3 text-white shadow-sm transition hover:bg-emerald-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            Search player salaries
          </button>
        </m.div>
      </section>
    </RevealMask>
  );
}