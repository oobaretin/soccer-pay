"use client";

import { m } from "framer-motion";
import Link from "next/link";
import { stagger, transition, useReducedMotion } from "@/lib/motion";

export type ArticleCardPreview = {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  rowCount: number;
};

export function ArticlesCardGrid({ items }: { items: ArticleCardPreview[] }) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: reduce
        ? { duration: 0 }
        : {
            staggerChildren: stagger.children,
            delayChildren: 0.08,
          },
    },
  };

  const item = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    show: reduce
      ? { opacity: 1, y: 0 }
      : { opacity: 1, y: 0, transition: transition.base },
  };

  return (
    <m.ul
      className="grid gap-4 sm:grid-cols-2"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {items.map((article) => (
        <m.li key={article.slug} variants={item}>
          <Link
            href={`/articles/${article.slug}`}
            className="card-title block rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-emerald-900/20 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <p className="eyebrow text-emerald-800 dark:text-emerald-400">
              {article.tag}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {article.title} 2026
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {article.summary}
            </p>
            {article.rowCount > 0 ? (
              <p className="mt-3 text-xs text-zinc-500">
                {article.rowCount} players listed
              </p>
            ) : null}
          </Link>
        </m.li>
      ))}
    </m.ul>
  );
}