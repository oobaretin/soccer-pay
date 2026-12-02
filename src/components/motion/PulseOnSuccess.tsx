"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/motion";

type Props = {
  children: ReactNode;
  /** Increment to trigger a success pulse. */
  pulseToken: number;
  className?: string;
};

export function PulseOnSuccess({ children, pulseToken, className }: Props) {
  const reduce = useReducedMotion();

  return (
    <m.div
      className={className}
      animate={
        pulseToken && !reduce
          ? {
              scale: [1, 1.02, 1],
              boxShadow: [
                "0 0 0 0 rgba(0,0,0,0)",
                "0 0 0 3px color-mix(in srgb, #059669 35%, transparent)",
                "0 0 0 0 rgba(0,0,0,0)",
              ],
            }
          : { scale: 1 }
      }
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </m.div>
  );
}