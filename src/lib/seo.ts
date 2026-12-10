import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildLocalizedPath, Locale } from "@/lib/i18n";

const SEO_KEYWORDS: Record<Locale, string[]> = {
  ar: [
    "نُورَك",
    "نورك",
    "تطبيق نُورَك",
    "تطبيق أذان",
    "مواقيت الصلاة",
    "القرآن الكريم",
    "أذكار الصباح والمساء",
    "شاشة القفل",
    "اتجاه القبلة",
    "تطبيق إسلامي بدون إعلانات",
    "تحميل APK أندرويد",
  ],
  en: [
    "Noorak",
    "Noorak app",
    "Adhan app",
    "offline prayer times",
    "lockscreen Adhan",
    "Uthmani Quran",
    "Morning Evening Azkar",
    "Qibla compass",
    "ad-free Islamic app",
    "Android APK",
  ],
};

export function buildLocaleMetadata(params: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  siteName: string;
}): Metadata {
  const { locale, path, title, description, siteName } = params;
  const arPath = buildLocalizedPath("ar", path);
  const enPath = buildLocalizedPath("en", path);
  const canonicalPath = locale === "en" ? enPath : arPath;
  const ogImageUrl = `${siteConfig.siteUrl}${buildLocalizedPath(
    locale,
    "/opengraph-image"
  )}`;

  return {
    title,
    description,
    applicationName: siteName,
    keywords: SEO_KEYWORDS[locale],
    category: "lifestyle",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonicalPath,
      languages: {
        ar: arPath,
        en: enPath,
        "x-default": arPath,
      },
    },
    openGraph: {
      title,
      description,
      siteName,
      url: `${siteConfig.siteUrl}${canonicalPath}`,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildHomeJsonLd(params: {
  locale: Locale;
  siteName: string;
  description: string;
  releaseVersion: string;
  faqItems: readonly { q: string; a: string }[];
}) {
  const baseUrl = siteConfig.siteUrl;
  const pageUrl = `${baseUrl}${buildLocalizedPath(params.locale, "/")}`;
  const logoUrl = `${baseUrl}/images/app_logo.png`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: params.siteName,
        inLanguage: params.locale === "ar" ? "ar" : "en",
      },
      {
        "@type": "MobileApplication",
        "@id": `${pageUrl}#app`,
        name: params.siteName,
        description: params.description,
        operatingSystem: "Android 8.0+",
        applicationCategory: "LifestyleApplication",
        softwareVersion: params.releaseVersion,
        isAccessibleForFree: true,
        downloadUrl: `${baseUrl}/api/download`,
        installUrl: pageUrl,
        softwareHelp: `${baseUrl}${buildLocalizedPath(params.locale, "/guide")}`,
        sameAs: [siteConfig.githubRepoUrl],
        image: logoUrl,
        inLanguage: ["ar", "en"],
        featureList:
          params.locale === "ar"
            ? [
                "محرك أذان لانهائي بلا إنترنت فوق شاشة القفل (adhan2 / Swift)",
                "إشعار متابعة الصلاة بعد الأذان (صلّيت ✓) مع الكتم الذكي",
                "المصحف الشريف بالرسم العثماني ومتتبع الوِرد اليومي",
                "16,674 حديثاً نبوياً محلياً ببحث فوري FTS5",
                "لوحة إحصاءات العبادات والتقويم الهجري (±4 أيام) ورمضان والعيد",
              ]
            : [
                "Infinite offline native lockscreen Adhan engine (adhan2 / Swift)",
                "Post-Prayer Check-In notification with Smart Suppression",
                "Complete Uthmani Quran with Daily Wird tracking",
                "16,674 offline Hadiths with instant FTS5 search",
                "Worship Analytics Dashboard, Hijri Calendar (±4d), Ramadan & Eid tools",
              ],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: params.faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildSubpageJsonLd(params: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  pageType: "AboutPage" | "TechArticle" | "WebPage" | "CollectionPage";
  homeLabel: string;
  pageLabel: string;
}) {
  const baseUrl = siteConfig.siteUrl;
  const homeUrl = `${baseUrl}${buildLocalizedPath(params.locale, "/")}`;
  const pageUrl = `${baseUrl}${buildLocalizedPath(params.locale, params.path)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": params.pageType,
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: params.title,
        headline: params.title,
        description: params.description,
        inLanguage: params.locale === "ar" ? "ar" : "en",
        isPartOf: { "@id": `${baseUrl}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: params.homeLabel,
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: params.pageLabel,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
