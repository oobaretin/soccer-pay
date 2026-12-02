"use client";

import { useCallback, useState } from "react";
import { PulseOnSuccess } from "@/components/motion/PulseOnSuccess";

type Props = {
  slugA?: string;
  slugB?: string;
};

export function CompareShareButton({ slugA, slugB }: Props) {
  const [pulseToken, setPulseToken] = useState(0);
  const [label, setLabel] = useState("Share comparison link");

  const ready = Boolean(slugA && slugB && slugA !== slugB);

  const copy = useCallback(async () => {
    if (!ready || !slugA || !slugB) return;
    const params = new URLSearchParams({ a: slugA, b: slugB });
    const href =
      typeof window !== "undefined"
        ? `${window.location.origin}/compare?${params.toString()}`
        : `/compare?${params.toString()}`;

    try {
      await navigator.clipboard.writeText(href);
      setLabel("Link copied");
      setPulseToken((n) => n + 1);
      window.setTimeout(() => setLabel("Share comparison link"), 2400);
    } catch {
      setLabel("Could not copy");
      window.setTimeout(() => setLabel("Share comparison link"), 2400);
    }
  }, [ready, slugA, slugB]);

  return (
    <PulseOnSuccess pulseToken={pulseToken} className="w-full sm:w-auto">
      <button
        type="button"
        disabled={!ready}
        onClick={copy}
        className="inline-flex min-h-11 w-full min-w-[12rem] items-center justify-center rounded-lg bg-emerald-800 px-6 py-3 text-white shadow-sm transition enabled:hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:bg-emerald-600 dark:enabled:hover:bg-emerald-500 sm:w-auto"
      >
        {label}
      </button>
    </PulseOnSuccess>
  );
}