"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { RevealMask } from "@/components/motion/RevealMask";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import { duration, easing, useReducedMotion } from "@/lib/motion";

export function PlayerSpreadStage({ children }: { children: ReactNode }) {
  const [wageFocus, setWageFocus] = useState(true);

  useEffect(() => {
    const el = document.getElementById("player-wage-hero");
    if (!el) {
      setWageFocus(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setWageFocus(entry.isIntersecting),
      { rootMargin: "-15% 0px -40% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="space-y-8"
      data-player-stage={wageFocus ? "wage" : "released"}
    >
      {children}
    </div>
  );
}

export function PlayerSpreadHero({ children }: { children: ReactNode }) {
  return (
    <RevealMask>
      <StaggerChildren className="space-y-3">{children}</StaggerChildren>
    </RevealMask>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export function PlayerSpreadReveal({ children, className }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <m.section
      data-player-follow
      className={className}
      initial={
        reduce
          ? false
          : { opacity: 0.88, clipPath: "inset(10% 0 0 0 round 0px)" }
      }
      whileInView={{ opacity: 1, clipPath: "inset(0 0 0 0 round 0px)" }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -48px 0px" }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: duration.slow, ease: easing.outExpo }
      }
    >
      {children}
    </m.section>
  );
}