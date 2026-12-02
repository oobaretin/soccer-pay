"use client";

import { LayoutGroup, m } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import { ContractTimingBadge } from "@/components/ContractTimingBadge";
import { WageAmountCell } from "@/components/WageAmountCell";
import { PlayerPhoto } from "@/components/PlayerPhoto";
import { WageStatusBadge } from "@/components/WageStatusBadge";
import { formatDate, type WageDisplay } from "@/lib/format";
import { spring, useReducedMotion } from "@/lib/motion";
import type { SalaryTableRow } from "@/lib/types";

type Props = {
  row: SalaryTableRow;
  rank: number;
  expanded: boolean;
  onToggle: () => void;
  wageDisplay: WageDisplay;
  weeklyEmphasis: boolean;
  annualEmphasis: boolean;
};

function layoutIdFor(playerId: string) {
  return `salary-mobile-${playerId}`;
}

export function PlayerSalaryMobileCard({
  row,
  rank,
  expanded,
  onToggle,
  wageDisplay,
  weeklyEmphasis,
  annualEmphasis,
}: Props) {
  const reduce = useReducedMotion();
  const layoutId = layoutIdFor(row.playerId);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onToggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded, onToggle]);

  const shell =
    "w-full rounded-xl border border-zinc-200 bg-white p-4 text-left shadow-sm dark:border-zinc-800 dark:bg-zinc-950";

  const wages = (
    <div className="mt-3 grid grid-cols-2 gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
      <div className="[&>div]:text-left">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          Weekly
        </p>
        <WageAmountCell
          amount={row.weeklyWageGbp}
          currency={row.currency}
          display={wageDisplay}
          emphasized={weeklyEmphasis}
        />
      </div>
      <div className="[&>div]:text-left">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          Annual
        </p>
        <WageAmountCell
          amount={row.annualWageGbp}
          currency={row.currency}
          display={wageDisplay}
          emphasized={annualEmphasis}
        />
      </div>
    </div>
  );

  const header = (
    <div className="flex items-start gap-3">
      <span className="w-6 shrink-0 pt-1 text-sm tabular-nums text-zinc-500">
        {rank}
      </span>
      <PlayerPhoto name={row.name} photoUrl={row.photoUrl} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-zinc-900 dark:text-zinc-100">
          {row.name}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {row.clubName ?? "—"}
          {row.position ? ` · ${row.position}` : ""}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {row.status ? <WageStatusBadge status={row.status} /> : null}
          <ContractTimingBadge contractEnd={row.contractEnd} />
        </div>
      </div>
    </div>
  );

  if (expanded) {
    return (
      <m.article
        layout
        layoutId={layoutId}
        transition={reduce ? { duration: 0 } : spring.gentle}
        className={`${shell} border-emerald-600/35 dark:border-emerald-500/35`}
        aria-expanded="true"
      >
        {header}
        {wages}
        <dl className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          {row.nationality ? (
            <div className="flex justify-between gap-4">
              <dt className="type-label text-zinc-500">Nationality</dt>
              <dd>{row.nationality}</dd>
            </div>
          ) : null}
          {row.leagueName ? (
            <div className="flex justify-between gap-4">
              <dt className="type-label text-zinc-500">League</dt>
              <dd>{row.leagueName}</dd>
            </div>
          ) : null}
          {row.contractEnd ? (
            <div className="flex justify-between gap-4">
              <dt className="type-label text-zinc-500">Contract</dt>
              <dd>{formatDate(row.contractEnd)}</dd>
            </div>
          ) : null}
        </dl>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={`/players/${row.slug}`}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-emerald-800 px-4 py-2 text-center text-white hover:bg-emerald-900 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            View full profile
          </Link>
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-zinc-200 px-4 py-2 text-zinc-700 dark:border-zinc-700 dark:text-zinc-200"
          >
            Close
          </button>
        </div>
      </m.article>
    );
  }

  return (
    <m.button
      type="button"
      layout
      layoutId={layoutId}
      transition={reduce ? { duration: 0 } : spring.gentle}
      onClick={onToggle}
      className={`${shell} hover:border-emerald-600/40 dark:hover:border-emerald-500/40`}
      aria-expanded="false"
    >
      {header}
      {wages}
      {row.contractEnd ? (
        <p className="mt-2 text-xs text-zinc-500">
          Contract ends {formatDate(row.contractEnd)}
        </p>
      ) : null}
    </m.button>
  );
}

type ListProps = {
  rows: SalaryTableRow[];
  expandedPlayerId: string | null;
  onToggle: (playerId: string) => void;
  wageDisplay: WageDisplay;
  weeklyEmphasis: boolean;
  annualEmphasis: boolean;
};

export function PlayerSalaryMobileCardList({
  rows,
  expandedPlayerId,
  onToggle,
  wageDisplay,
  weeklyEmphasis,
  annualEmphasis,
}: ListProps) {
  return (
    <LayoutGroup id="salary-mobile-list">
      <div className="space-y-2 md:hidden">
        {rows.map((row, index) => (
          <PlayerSalaryMobileCard
            key={row.playerId}
            row={row}
            rank={index + 1}
            expanded={expandedPlayerId === row.playerId}
            onToggle={() => onToggle(row.playerId)}
            wageDisplay={wageDisplay}
            weeklyEmphasis={weeklyEmphasis}
            annualEmphasis={annualEmphasis}
          />
        ))}
      </div>
    </LayoutGroup>
  );
}