"use client";

import { m } from "framer-motion";
import { Children, type ReactNode } from "react";
import { stagger, transition, useReducedMotion } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
};

export function StaggerChildren({ children, className }: Props) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: reduce
        ? { duration: 0 }
        : {
            staggerChildren: stagger.children,
            delayChildren: stagger.delayChildren,
          },
    },
  };

  const item = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    show: reduce
      ? { opacity: 1, y: 0 }
      : { opacity: 1, y: 0, transition: transition.base },
  };

  return (
    <m.div
      className={className}
      variants={container}
      initial="hidden"
      animate="show"
    >
      {Children.toArray(children).map((child, i) => (
        <m.div key={i} variants={item}>
          {child}
        </m.div>
      ))}
    </m.div>
  );
}