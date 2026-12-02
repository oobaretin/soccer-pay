"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";
import { EditorialHero } from "@/components/home/EditorialHero";
import { HomeEditorialStage } from "@/components/home/HomeEditorialStage";

type Props = {
  salarySection: ReactNode;
};

export function HomePageClient({ salarySection }: Props) {
  const [heroFocus, setHeroFocus] = useState(true);

  const releaseStage = useCallback(() => {
    setHeroFocus(false);
  }, []);

  useEffect(() => {
    if (!heroFocus) return;
    const onScroll = () => {
      if (window.scrollY > 72) releaseStage();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [heroFocus, releaseStage]);

  return (
    <HomeEditorialStage stageActive={heroFocus}>
      <EditorialHero onPrimaryAction={releaseStage} />
      <div id="salary-explore" data-home-secondary>
        {salarySection}
      </div>
    </HomeEditorialStage>
  );
}