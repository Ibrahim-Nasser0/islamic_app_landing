import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeaturesPageView } from "@/components/FeaturesPageView";
import { JsonLd } from "@/components/JsonLd";
import { getLatestReleaseInfo } from "@/lib/github-release";
import {
  getCommonMessages,
  getFeaturesMessages,
  isValidLocale,
} from "@/lib/i18n";
import { getLandingDynamicData } from "@/lib/landing-data";
import { buildLocaleMetadata, buildSubpageJsonLd } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const [common, features] = await Promise.all([
    getCommonMessages(locale),
    getFeaturesMessages(locale),
  ]);

  return buildLocaleMetadata({
    locale,
    path: "/features",
    title: features.seo.title,
    description: features.seo.description,
    siteName: common.seo.siteName,
  });
}

export default async function FeaturesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const [common, features, release, dynamicData] = await Promise.all([
    getCommonMessages(locale),
    getFeaturesMessages(locale),
    getLatestReleaseInfo(),
    getLandingDynamicData(),
  ]);

  const jsonLd = buildSubpageJsonLd({
    locale,
    path: "/features",
    title: features.seo.title,
    description: features.seo.description,
    pageType: "CollectionPage",
    homeLabel: common.nav.home,
    pageLabel: common.nav.features,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <FeaturesPageView
        locale={locale}
        common={common}
        messages={features}
        releaseVersion={release.version}
        downloadCount={dynamicData.downloadCount}
      />
    </>
  );
}
