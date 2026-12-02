"use client";

import type { ReactNode } from "react";
import { RevealMask } from "@/components/motion/RevealMask";

export function ArticlesIndexHero({ children }: { children: ReactNode }) {
  return <RevealMask>{children}</RevealMask>;
}