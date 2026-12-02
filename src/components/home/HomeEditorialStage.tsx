"use client";

import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  stageActive: boolean;
};

export function HomeEditorialStage({ children, stageActive }: Props) {
  return (
    <div
      className="space-y-6"
      data-home-stage={stageActive ? "active" : "released"}
    >
      {children}
    </div>
  );
}