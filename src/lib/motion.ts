import type { Transition } from "framer-motion";

export {
  useReducedMotion,
  type Transition,
} from "framer-motion";

/** Seconds — pair with Framer `transition.duration`. */
export const duration = {
  instant: 0.12,
  fast: 0.2,
  base: 0.32,
  slow: 0.48,
} as const;

export const easing = {
  outExpo: [0.16, 1, 0.3, 1] as const,
};

export const spring = {
  gentle: { type: "spring" as const, stiffness: 260, damping: 24 },
  snappy: { type: "spring" as const, stiffness: 400, damping: 30 },
  rubberBand: { type: "spring" as const, stiffness: 180, damping: 12 },
};

export const transition = {
  fast: {
    duration: duration.fast,
    ease: easing.outExpo,
  } satisfies Transition,
  base: {
    duration: duration.base,
    ease: easing.outExpo,
  } satisfies Transition,
};

export const stagger = {
  children: 0.06,
  delayChildren: 0.04,
} as const;