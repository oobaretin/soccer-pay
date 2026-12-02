"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconCrossfade } from "@/components/motion/IconCrossfade";

function SwapIcon({ direction }: { direction: "ab" | "ba" }) {
  if (direction === "ab") {
    return (
      <svg
        className="size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        aria-hidden
      >
        <path d="M7 7h10M17 7l-3-3M17 7l-3 3M17 17H7M7 17l3 3M7 17l3-3" />
      </svg>
    );
  }
  return (
    <svg
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M17 7H7M7 7l3-3M7 7l3 3M7 17h10M17 17l-3 3M17 17l-3-3" />
    </svg>
  );
}

export function CompareSwapButton({
  slugA,
  slugB,
}: {
  slugA?: string;
  slugB?: string;
}) {
  const router = useRouter();
  const [iconKey, setIconKey] = useState<"ab" | "ba">("ab");

  if (!slugA || !slugB || slugA === slugB) return null;

  return (
    <button
      type="button"
      onClick={() => {
        setIconKey((k) => (k === "ab" ? "ba" : "ab"));
        const params = new URLSearchParams();
        params.set("a", slugB);
        params.set("b", slugA);
        router.push(`/compare?${params.toString()}`);
      }}
      className="inline-flex min-h-9 items-center justify-center gap-2 self-start rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-600 shadow-sm transition hover:border-emerald-600/40 hover:text-emerald-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-emerald-300"
    >
      <IconCrossfade iconKey={iconKey}>
        <SwapIcon direction={iconKey} />
      </IconCrossfade>
      Swap players
    </button>
  );
}