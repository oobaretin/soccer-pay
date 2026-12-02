"use client";

import { ComparePicker } from "@/components/ComparePicker";
import { CompareShareButton } from "@/components/compare/CompareShareButton";
import { CompareSwapButton } from "@/components/CompareSwapButton";
import type { PlayerOption } from "@/components/PlayerCombobox";

type Props = {
  players: PlayerOption[];
  slugA?: string;
  slugB?: string;
};

export function CompareToolbar({ players, slugA, slugB }: Props) {
  return (
    <div className="space-y-4">
      <ComparePicker players={players} slugA={slugA} slugB={slugB} />
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <CompareShareButton slugA={slugA} slugB={slugB} />
        <CompareSwapButton slugA={slugA} slugB={slugB} />
      </div>
    </div>
  );
}