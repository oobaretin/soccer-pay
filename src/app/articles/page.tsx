import type { Metadata } from "next";
import { ArticlesCardGrid } from "@/components/articles/ArticlesCardGrid";
import { ArticlesIndexHero } from "@/components/articles/ArticlesIndexHero";
import { PageHeader } from "@/components/PageHeader";
import { articleDefinitions } from "@/content/article-definitions";
import { getArticlePreview } from "@/lib/queries/get-article-data";
import { siteUrl } from "@/lib/site-url";

const INDEX_TITLE = "Football Salary Rankings & Analysis | FB Salaries";

export const metadata: Metadata = {
  title: { absolute: INDEX_TITLE },
  description:
    "Data-driven football salary rankings and contract analysis, updated from our live wage database.",
  alternates: {
    canonical: siteUrl("/articles"),
  },
  openGraph: {
    title: INDEX_TITLE,
    description:
      "Live highest-paid lists, league breakdowns, and expiring contracts.",
    url: siteUrl("/articles"),
  },
  twitter: {
    card: "summary",
    title: INDEX_TITLE,
    description:
      "Live highest-paid lists, league breakdowns, and expiring contracts.",
  },
};

export default async function ArticlesIndexPage() {
  const previews = await Promise.all(
    articleDefinitions.map(async (article) => ({
      article,
      preview: await getArticlePreview(article.slug),
    })),
  );

  const cards = previews.map(({ article, preview }) => ({
    slug: article.slug,
    tag: article.tag,
    title: article.title,
    summary: article.summary,
    rowCount: preview.rowCount,
  }));

  return (
    <div className="space-y-8">
      <ArticlesIndexHero>
        <PageHeader
          title="Football salary rankings & analysis"
          subtitle="Live lists built from our wage database — figures refresh when contracts are updated."
          breadcrumbs={[{ label: "Salaries", href: "/" }, { label: "Articles" }]}
        />
      </ArticlesIndexHero>
      <ArticlesCardGrid items={cards} />
    </div>
  );
}
