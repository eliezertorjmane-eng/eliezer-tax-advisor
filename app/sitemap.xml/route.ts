import { frenchCalculatorSlugs } from "@/lib/calculators";
import { articles } from "@/lib/content/articles";
import { getArticleUrl } from "@/lib/content/articleHelpers";
import { getPageUrl, locales, siteUrl, type PageKey } from "@/lib/i18n";
import { resourceSlugs } from "@/lib/resources";

const pages = ["home", "services", "about", "faq", "contact"] as const satisfies readonly PageKey[];

type SitemapEntry = {
  url: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  lastModified?: string;
};

// Dates réelles de dernière modification par section, maintenues à la main.
// Ne jamais remettre "maintenant" : Google apprend à ignorer un lastmod fictif.
const SECTION_LAST_MODIFIED = {
  core: "2026-12-23T00:00:00.000Z",
  resources: "2026-12-22T00:00:00.000Z",
  calculators: "2026-12-23T00:00:00.000Z"
} as const;

function entryToXml(entry: SitemapEntry) {
  const lastModified = entry.lastModified ?? SECTION_LAST_MODIFIED.core;

  return [
    "<url>",
    `<loc>${entry.url}</loc>`,
    `<lastmod>${lastModified}</lastmod>`,
    `<changefreq>${entry.changeFrequency}</changefreq>`,
    `<priority>${entry.priority}</priority>`,
    "</url>"
  ].join("\n");
}

export function GET() {
  const localizedPages: SitemapEntry[] = locales.flatMap((locale) =>
    pages.map((page) => ({
      url: getPageUrl(locale, page),
      changeFrequency: page === "home" ? "weekly" : "monthly",
      priority: page === "home" ? 1 : 0.7,
      lastModified: SECTION_LAST_MODIFIED.core
    }))
  );

  const frenchResources: SitemapEntry[] = resourceSlugs.map((slug) => ({
    url: `${siteUrl}/fr/${slug}`,
    changeFrequency: "monthly",
    priority: slug === "ressources" ? 0.8 : 0.7,
    lastModified: SECTION_LAST_MODIFIED.resources
  }));

  const calculatorPages: SitemapEntry[] = [
    `${siteUrl}/fr/calculateurs`,
    `${siteUrl}/en/calculators`,
    `${siteUrl}/he/calculators`,
    ...frenchCalculatorSlugs.map((slug) => `${siteUrl}/fr/calculateurs/${slug}`)
  ].map((url) => ({
    url,
    changeFrequency: "monthly",
    priority: url.endsWith("/calculateurs") || url.endsWith("/calculators") ? 0.9 : 0.8,
    lastModified: SECTION_LAST_MODIFIED.calculators
  }));

  const latestArticleDate = articles
    .filter((article) => article.locale === "fr")
    .reduce((max, article) => (article.updatedAt > max ? article.updatedAt : max), "2026-01-01");
  const articleIndexes: SitemapEntry[] = [
    `${siteUrl}/fr/guides`,
    `${siteUrl}/fr/cas-reels`
  ].map((url) => ({
    url,
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: new Date(`${latestArticleDate}T00:00:00Z`).toISOString()
  }));

  const articlePages: SitemapEntry[] = articles
    .filter((article) => article.locale === "fr" && (article.type === "guide" || article.type === "case-study"))
    .map((article) => ({
      url: getArticleUrl(article),
      changeFrequency: "monthly",
      priority: article.featured ? 0.85 : 0.78,
      lastModified: new Date(`${article.updatedAt}T00:00:00Z`).toISOString()
    }));

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...[...localizedPages, ...frenchResources, ...calculatorPages, ...articleIndexes, ...articlePages].map((entry) =>
      entryToXml(entry)
    ),
    "</urlset>"
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8"
    }
  });
}
