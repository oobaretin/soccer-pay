"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { duration, easing, useReducedMotion } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
};

export function RevealMask({ children, className }: Props) {
  const reduce = useReducedMotion();

  return (
    <m.div
      className={className}
      initial={
        reduce
          ? { opacity: 1, clipPath: "inset(0 0 0% 0)" }
          : { opacity: 0.92, clipPath: "inset(0 0 12% 0 round 0px)" }
      }
      animate={{ opacity: 1, clipPath: "inset(0 0 0% 0 round 0px)" }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: duration.slow, ease: easing.outExpo }
      }
    >
      {children}
    </m.div>
  );
}