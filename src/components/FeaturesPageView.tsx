"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BarChart3,
  BellRing,
  Bookmark,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Heart,
  MapPin,
  Moon,
  ScrollText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import {
  buildLocalizedPath,
  CommonMessages,
  FeaturesMessages,
  Locale,
} from "@/lib/i18n";
import { FooterSection } from "./FooterSection";
import {
  GoldHairlineDivider,
  ManuscriptCorners,
  OctagonalIconFrame,
  OctagramPatternOverlay,
  RubElHizbMark,
  SANCTUARY_PRIMARY_CTA,
  SANCTUARY_SECONDARY_BTN,
  SectionSanctuaryHeader,
} from "./GeometricMotifs";
import { SiteHeader } from "./SiteHeader";

const FEATURE_ICONS = {
  bell: BellRing,
  smartphone: Smartphone,
  "check-circle": CheckCircle2,
  volume: Volume2,
  compass: Compass,
  "map-pin": MapPin,
  "book-open": BookOpen,
  bookmark: Bookmark,
  heart: Heart,
  scroll: ScrollText,
  sparkles: Sparkles,
  "bar-chart": BarChart3,
  calendar: Calendar,
  moon: Moon,
  shield: ShieldCheck,
} as const;

interface FeaturesPageViewProps {
  locale: Locale;
  common: CommonMessages;
  messages: FeaturesMessages;
  releaseVersion?: string;
  downloadCount?: number;
}

export function FeaturesPageView({
  locale,
  common,
  messages: t,
  releaseVersion,
  downloadCount,
}: FeaturesPageViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleItems =
    selectedCategory === "all"
      ? t.items
      : t.items.filter((item) => item.category === selectedCategory);

  const downloadHref = buildLocalizedPath(locale, "/#download");
  const guideHref = buildLocalizedPath(locale, "/guide");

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

        {/* Interactive Category Filter & 15-Feature Grid */}
        <section className="sanctuary-container sanctuary-section-y">
          <div
            role="tablist"
            aria-label={t.filterLabel}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {t.categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-2xl border px-4 py-2 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467] ${
                    active
                      ? "border-[#D8B467]/60 bg-gradient-to-b from-[#1B5E4F] to-[#124035] text-[#F6E2A8]"
                      : "border-[var(--sanctuary-border)] bg-[#0D1915] text-[#98ABA2] hover:border-[#D8B467]/35 hover:text-[#F2EFE9]"
                  }`}
                >
                  {active && <RubElHizbMark className="h-2.5 w-2.5 text-[#E5C67E]" />}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const Icon =
                FEATURE_ICONS[item.icon as keyof typeof FEATURE_ICONS] ??
                Sparkles;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border border-[var(--sanctuary-border)] bg-[var(--sanctuary-surface)] p-6 transition-colors hover:border-[var(--sanctuary-gold)]/55"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <OctagonalIconFrame>
                        <Icon className="h-4 w-4 text-[#E0B866]" />
                      </OctagonalIconFrame>
                      <span className="rounded-full border border-[#D8B467]/20 bg-[var(--sanctuary-surface-alt)] px-3 py-1 text-[11px] font-semibold text-[#D8B467]">
                        {item.badge}
                      </span>
                    </div>

                    <h2 className="mt-5 text-lg font-bold text-[var(--sanctuary-ink)]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--sanctuary-muted)]">
                      {item.desc}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[var(--sanctuary-border)] pt-4">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#B2C2BA]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2A8772]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <GoldHairlineDivider />

        {/* Calm Comparison Section */}
        <section className="sanctuary-container sanctuary-section-y">
          <SectionSanctuaryHeader
            centered
            eyebrow={t.comparison.eyebrow}
            title={t.comparison.title}
            subtitle={t.comparison.subtitle}
          />

          <div className="mt-10 overflow-hidden rounded-3xl border border-[#D8B467]/30 bg-[#0D1915]">
            <div className="hidden grid-cols-12 border-b border-[#D8B467]/20 bg-[#0A1410] px-6 py-4 text-xs font-bold text-[#E0B866] md:grid">
              <div className="col-span-3">{t.comparison.colTopic}</div>
              <div className="col-span-4 text-[#92A49B]">
                {t.comparison.colTypical}
              </div>
              <div className="col-span-5 text-[#6EE7B7]">
                {t.comparison.colZad}
              </div>
            </div>

            <div className="divide-y divide-[var(--sanctuary-border)]">
              {t.comparison.rows.map((row) => (
                <div
                  key={row.topic}
                  className="grid gap-3 px-5 py-5 text-sm md:grid-cols-12 md:items-center md:px-6"
                >
                  <div className="font-bold text-[#F4EFE4] md:col-span-3">
                    {row.topic}
                  </div>
                  <div className="flex items-start gap-2 text-xs leading-relaxed text-[#92A49B] md:col-span-4">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]/75" />
                    <span>{row.typical}</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs leading-relaxed font-semibold text-[#D6F5E8] md:col-span-5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>{row.zad}</span>
                  </div>
                </div>
              ))}
            </div>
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
