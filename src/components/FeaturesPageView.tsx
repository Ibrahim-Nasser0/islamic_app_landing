import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Smartphone,
  X,
} from "lucide-react";
import {
  buildLocalizedPath,
  CommonMessages,
  FeaturesMessages,
  Locale,
  TopicHubId,
  TopicsMessages,
} from "@/lib/i18n";
import { FeaturesFilterGrid } from "./FeaturesFilterGrid";
import { FooterSection } from "./FooterSection";
import {
  GoldHairlineDivider,
  ManuscriptCorners,
  OctagramPatternOverlay,
  RubElHizbMark,
  SANCTUARY_PRIMARY_CTA,
  SANCTUARY_SECONDARY_BTN,
  SectionSanctuaryHeader,
} from "./GeometricMotifs";
import { SiteHeader } from "./SiteHeader";

interface FeaturesPageViewProps {
  locale: Locale;
  common: CommonMessages;
  messages: FeaturesMessages;
  topics: TopicsMessages;
  releaseVersion?: string;
  downloadCount?: number;
}

const TOPIC_ORDER: TopicHubId[] = ["prayer", "hadith", "quran"];

export function FeaturesPageView({
  locale,
  common,
  messages: t,
  topics,
  releaseVersion,
  downloadCount,
}: FeaturesPageViewProps) {
  const downloadHref = buildLocalizedPath(locale, "/#download");
  const guideHref = buildLocalizedPath(locale, "/guide");
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-[#07100D] text-[#F2EFE9]">
      <SiteHeader locale={locale} messages={common} activePage="features" />

      <main id="main-content">
        {/* Hero Banner + Proof Metrics */}
        <section className="relative overflow-hidden border-b border-[var(--sanctuary-border)] bg-gradient-to-b from-[#07100D] via-[#0B1713] to-[#07100D] py-14 sm:py-20">
          <div className="text-[#2A8772]">
            <OctagramPatternOverlay />
          </div>
          <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B467]/35 bg-[#0D1915] px-4 py-1.5 text-xs font-semibold text-[#E0B866]">
              <RubElHizbMark className="h-3.5 w-3.5 text-[#E0B866]" />
              <span>{t.eyebrow}</span>
            </div>

            <h1 className="font-sacred mt-5 text-3xl leading-tight font-bold text-[#F4EFE4] sm:text-5xl">
              {t.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#92A49B] sm:text-base">
              {t.subtitle}
            </p>
            <p className="mt-3 text-xs font-medium text-[#D8B467]/85">
              {t.lastUpdated}
            </p>

            <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {t.proofMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-[#D8B467]/25 bg-[#0D1915]/90 p-4 text-center"
                >
                  <span className="font-latin block text-2xl font-extrabold text-[#F5DFA4] sm:text-3xl">
                    {metric.value}
                  </span>
                  <span className="mt-1 block text-xs font-bold text-[#F2EFE9]">
                    {metric.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[#92A49B]">
                    {metric.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Category Filter & 15-Feature Grid (Isolated Client Island) */}
        <section className="sanctuary-container sanctuary-section-y">
          <FeaturesFilterGrid messages={t} />
        </section>

        <GoldHairlineDivider />

        {/* Focused Topic Hubs Cross-Links */}
        <section className="sanctuary-container sanctuary-section-y">
          <SectionSanctuaryHeader
            centered
            eyebrow={t.topicHubs.eyebrow}
            title={t.topicHubs.title}
            subtitle={t.topicHubs.subtitle}
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TOPIC_ORDER.map((id) => {
              const hub = topics.hubs[id];
              return (
                <Link
                  key={id}
                  href={buildLocalizedPath(locale, hub.slug)}
                  className="group flex flex-col justify-between rounded-3xl border border-[#D8B467]/25 bg-[#0D1915] p-6 transition-all hover:border-[#D8B467]/60 hover:bg-[#10201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467]"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#E0B866]">
                      <RubElHizbMark className="h-2.5 w-2.5" />
                      <span>{hub.eyebrow}</span>
                    </span>
                    <h2 className="mt-3 text-lg font-bold text-[#F4EFE4] group-hover:text-[#F6E2A8]">
                      {hub.shortLabel}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#9BB0A6] sm:text-sm">
                      {hub.shortDesc}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#D8B467]">
                    <span>{t.topicHubs.exploreLabel}</span>
                    <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <GoldHairlineDivider />

        {/* Semantic HTML Comparison Table (GEO + Accessibility Friendly) */}
        <section className="sanctuary-container sanctuary-section-y">
          <SectionSanctuaryHeader
            centered
            eyebrow={t.comparison.eyebrow}
            title={t.comparison.title}
            subtitle={t.comparison.subtitle}
          />

          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#D8B467]/30 bg-[#0D1915]">
            <table className="w-full min-w-[640px] border-collapse text-start">
              <thead>
                <tr className="border-b border-[#D8B467]/20 bg-[#0A1410] text-xs font-bold text-[#E0B866]">
                  <th scope="col" className="px-6 py-4 text-start">
                    {t.comparison.colTopic}
                  </th>
                  <th scope="col" className="px-6 py-4 text-start text-[#92A49B]">
                    {t.comparison.colTypical}
                  </th>
                  <th scope="col" className="px-6 py-4 text-start text-[#6EE7B7]">
                    {t.comparison.colZad}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--sanctuary-border)]">
                {t.comparison.rows.map((row) => (
                  <tr key={row.topic} className="align-top text-sm">
                    <th
                      scope="row"
                      className="px-6 py-5 text-start font-bold text-[#F4EFE4]"
                    >
                      {row.topic}
                    </th>
                    <td className="px-6 py-5 text-xs leading-relaxed text-[#92A49B]">
                      <div className="flex items-start gap-2">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]/75" />
                        <span>{row.typical}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-xs leading-relaxed font-semibold text-[#D6F5E8]">
                      <div className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{row.zad}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Closing Sanctuary CTA */}
        <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8 sm:pb-24">
          <div className="relative overflow-hidden rounded-[32px] border border-[#D8B467]/35 bg-gradient-to-br from-[#0F2620] via-[#12362D] to-[#0D1915] px-6 py-10 text-center sm:px-10">
            <ManuscriptCorners color="rgba(224, 184, 102, 0.4)" />
            <h2 className="font-sacred text-2xl font-bold text-[#FBF7EE] sm:text-3xl">
              {t.closingCta.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#B2C2BA]">
              {t.closingCta.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={downloadHref}
                className={`inline-flex min-h-12 items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467] ${SANCTUARY_PRIMARY_CTA}`}
              >
                <Download className="h-4 w-4 text-[#F2D184]" />
                <span>{t.closingCta.downloadBtn}</span>
              </Link>
              <Link
                href={guideHref}
                className={`inline-flex min-h-12 items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467] ${SANCTUARY_SECONDARY_BTN}`}
              >
                <Smartphone className="h-4 w-4 text-[#D8B467]" />
                <span>{t.closingCta.guideBtn}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <FooterSection
        locale={locale}
        messages={common}
        releaseVersion={releaseVersion}
        downloadCount={downloadCount}
      />
    </div>
  );
}
