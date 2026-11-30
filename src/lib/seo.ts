import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildLocalizedPath, Locale } from "@/lib/i18n";

const SEO_KEYWORDS: Record<Locale, string[]> = {
  ar: [
    "زاد المسلم",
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
    "Zad Al-Muslim",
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
  const logoUrl = `${siteConfig.siteUrl}/images/app_logo.png`;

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
          url: logoUrl,
          width: 512,
          height: 512,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [logoUrl],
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
        image: logoUrl,
        inLanguage: ["ar", "en"],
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
  pageType: "AboutPage" | "TechArticle" | "WebPage";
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
