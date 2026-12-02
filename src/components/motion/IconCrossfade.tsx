"use client";

import { AnimatePresence, m } from "framer-motion";
import type { ReactNode } from "react";
import { duration, easing, useReducedMotion } from "@/lib/motion";

type Props = {
  iconKey: string;
  children: ReactNode;
  className?: string;
};

export function IconCrossfade({ iconKey, children, className }: Props) {
  const reduce = useReducedMotion();

  return (
    <span className={`relative inline-flex size-5 items-center justify-center ${className ?? ""}`}>
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={iconKey}
          initial={
            reduce
              ? { opacity: 1, scale: 1, filter: "blur(0px)" }
              : { opacity: 0, scale: 0.82, filter: "blur(4px)" }
          }
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.08, filter: "blur(4px)" }
          }
          transition={
            reduce
              ? { duration: 0 }
              : { duration: duration.fast, ease: easing.outExpo }
          }
          className="absolute inset-0 inline-flex items-center justify-center"
          aria-hidden
        >
          {children}
        </m.span>
      </AnimatePresence>
    </span>
  );
}