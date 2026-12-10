import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { buildLocalizedPath, SUPPORTED_LOCALES } from "@/lib/i18n";

const PUBLIC_ROUTES = [
  "/",
  "/features",
  "/prayer-times-adhan",
  "/hadith-prophetic-sunnah",
  "/quran-islamic-tools",
  "/guide",
  "/about",
  "/privacy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const lastModified = new Date(siteConfig.contentLastUpdatedIso);

  return SUPPORTED_LOCALES.flatMap((locale) =>
    PUBLIC_ROUTES.map((route) => {
      const path = buildLocalizedPath(locale, route);
      const arPath = buildLocalizedPath("ar", route);
      const enPath = buildLocalizedPath("en", route);
      const isTopicOrCore =
        route === "/features" ||
        route === "/guide" ||
        route === "/prayer-times-adhan" ||
        route === "/hadith-prophetic-sunnah" ||
        route === "/quran-islamic-tools";

      return {
        url: `${baseUrl}${path}`,
        lastModified,
        changeFrequency:
          route === "/" || isTopicOrCore ? "weekly" : "monthly",
        priority: route === "/" ? 1 : isTopicOrCore ? 0.9 : 0.7,
        alternates: {
          languages: {
            ar: `${baseUrl}${arPath}`,
            en: `${baseUrl}${enPath}`,
            "x-default": `${baseUrl}${arPath}`,
          },
        },
      };
    })
  );
}
