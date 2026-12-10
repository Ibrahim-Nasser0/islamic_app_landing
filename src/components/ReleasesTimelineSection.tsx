"use client";

import {
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Wrench,
  Zap,
} from "lucide-react";
import { buildTrackedDownloadPath } from "@/lib/download-url";
import { ReleaseDownloadInfo } from "@/lib/github-release";
import { HomeMessages, Locale } from "@/lib/i18n";
import {
  AppReleaseItem,
  ReleaseHighlight,
  ReleaseHighlightType,
  ReleaseType,
} from "@/lib/supabase/config";
import {
  ManuscriptCorners,
  RubElHizbMark,
  SANCTUARY_PRIMARY_CTA,
  SANCTUARY_SECONDARY_BTN,
  SectionSanctuaryHeader,
} from "./GeometricMotifs";
import { useLandingState } from "./LandingStateProvider";
import { ScrollReveal } from "./MotionSanctuary";

interface ReleasesTimelineSectionProps {
  locale: Locale;
  messages: HomeMessages["timeline"];
  releases: AppReleaseItem[];
  latestFallback: ReleaseDownloadInfo;
}

function getHighlightBadge(
  type: ReleaseHighlightType,
  labels: HomeMessages["timeline"]["highlightBadges"]
) {
  switch (type) {
    case "fix":
      return {
        label: labels.fix,
        icon: Wrench,
        className: "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#7DD3FC]",
      };
    case "improvement":
      return {
        label: labels.improvement,
        icon: Zap,
        className: "border-[#D8B467]/40 bg-[#D8B467]/12 text-[#F2D184]",
      };
    case "feature":
    default:
      return {
        label: labels.feature,
        icon: CheckCircle2,
        className: "border-[#D8B467]/40 bg-[#D8B467]/10 text-[#F5DFA4]",
      };
  }
}

export function ReleasesTimelineSection({
  locale,
  messages: t,
  releases,
  latestFallback,
}: ReleasesTimelineSectionProps) {
  const ctx = useLandingState();
  const detectedArch = ctx?.detectedArch ?? null;
  const isAr = locale === "ar";

  const items: AppReleaseItem[] =
    releases.length > 0
      ? releases
      : [
          {
            id: "github-latest-fallback",
            version: latestFallback.version,
            release_type: "minor",
            title_ar: t.fallbackTitle,
            title_en: t.fallbackTitle,
            summary_ar: latestFallback.releaseNotes ?? t.fallbackSummary,
            summary_en: latestFallback.releaseNotes ?? t.fallbackSummary,
            highlights_ar: [],
            highlights_en: [],
            apk_url: latestFallback.hasDirectApk
              ? latestFallback.downloadUrl
              : null,
            github_release_url: latestFallback.releasesPageUrl,
            is_featured: true,
            is_published: true,
            released_at:
              latestFallback.publishedAt ?? new Date().toISOString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ];

  return (
    <section
      id="timeline"
      className="scroll-mt-28 mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <ScrollReveal>
        <SectionSanctuaryHeader
          centered
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
        />
      </ScrollReveal>

      <div className="relative mt-12">
        {/* Vertical Gold Timeline Spine */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 start-4 w-px bg-gradient-to-b from-[#D8B467]/65 via-[#D8B467]/30 to-transparent sm:start-6"
        />

        <div className="space-y-7">
          {items.map((item, idx) => {
            const title = isAr
              ? item.title_ar
              : item.title_en?.trim() || item.title_ar;
            const summary = isAr
              ? item.summary_ar
              : item.summary_en?.trim() || item.summary_ar;
            const highlights: ReleaseHighlight[] = isAr
              ? item.highlights_ar
              : item.highlights_en?.length > 0
                ? item.highlights_en
                : item.highlights_ar;

            const dateStr = new Date(item.released_at).toLocaleDateString(
              isAr ? "ar-EG" : "en-US",
              { year: "numeric", month: "short", day: "numeric" }
            );

            const isLatest = idx === 0 || item.is_featured;
            const downloadHref = item.apk_url
              ? buildTrackedDownloadPath({
                  source: "timeline",
                  locale,
                  version: item.version,
                  target: item.apk_url,
                  arch: detectedArch,
                })
              : null;

            return (
              <ScrollReveal
                key={item.id}
                variant="side"
                delayMs={Math.min(idx * 90, 270)}
              >
                <article className="relative ps-11 sm:ps-16">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute start-0.5 top-6 flex h-7 w-7 items-center justify-center rounded-full border sm:start-2.5 ${
                      isLatest
                        ? "border-[#D8B467] bg-[#163C31] shadow-[0_0_16px_rgba(216,180,103,0.35)]"
                        : "border-[#D8B467]/40 bg-[#0D1915]"
                    }`}
                  >
                    <RubElHizbMark
                      className={`h-3.5 w-3.5 ${
                        isLatest ? "text-[#F2D184]" : "text-[#D8B467]/75"
                      }`}
                    />
                  </span>

                  <div
                    className={`relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-colors sm:p-7 ${
                      isLatest
                        ? "border-[#D8B467]/45 bg-gradient-to-br from-[#0F211B] via-[#0D1915] to-[#091310]"
                        : "border-[var(--sanctuary-border)] bg-[#0D1915]/95 hover:border-[#D8B467]/35"
                    }`}
                  >
                  {isLatest && <ManuscriptCorners />}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-latin inline-flex items-center gap-1.5 rounded-xl border border-[#D8B467]/45 bg-[#132922] px-3 py-1 text-xs font-extrabold text-[#F5DFA4]">
                        {item.version}
                      </span>
                      <span className="rounded-xl border border-[#D8B467]/20 bg-[#07100D] px-2.5 py-1 text-[11px] font-semibold text-[#D8B467]">
                        {t.releaseTypes[item.release_type as ReleaseType] ??
                          item.release_type}
                      </span>
                      {idx === 0 && (
                        <span className="inline-flex items-center gap-1 rounded-xl border border-[#D8B467]/45 bg-[#0C1713] px-2.5 py-1 text-[11px] font-bold text-[#F5DFA4]">
                          <RubElHizbMark className="h-2.5 w-2.5 text-[#D8B467]" />
                          <span>{t.latestBadge}</span>
                        </span>
                      )}
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs text-[#92A49B]">
                      <Calendar className="h-3.5 w-3.5 text-[#D8B467]" />
                      <span>{dateStr}</span>
                    </div>
                  </div>

                  <h3 className="font-sacred mt-3.5 text-xl font-bold text-[#F4EFE4] sm:text-2xl">
                    {title}
                  </h3>

                  {summary && (
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#9FB0A8]">
                      {summary}
                    </p>
                  )}

                  {highlights.length > 0 && (
                    <ul className="mt-4 space-y-2.5 border-t border-[#D8B467]/12 pt-4">
                      {highlights.map((h, hIdx) => {
                        const badge = getHighlightBadge(
                          h.type,
                          t.highlightBadges
                        );
                        const BadgeIcon = badge.icon;
                        return (
                          <li
                            key={`${item.id}-h-${hIdx}`}
                            className="flex items-start gap-2.5 text-sm text-[#E2E8E5]"
                          >
                            <span
                              className={`mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-bold ${badge.className}`}
                            >
                              <BadgeIcon className="h-3 w-3" />
                              <span>{badge.label}</span>
                            </span>
                            <span className="leading-relaxed">{h.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {(downloadHref || item.github_release_url) && (
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {downloadHref && (
                        <a
                          href={downloadHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={ctx?.incrementDownloadCount}
                          className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467] ${SANCTUARY_PRIMARY_CTA}`}
                        >
                          <Download className="h-3.5 w-3.5 text-[#F2D184]" />
                          <span>{t.downloadBtn}</span>
                        </a>
                      )}
                      {item.github_release_url && (
                        <a
                          href={item.github_release_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467] ${SANCTUARY_SECONDARY_BTN}`}
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-[#D8B467]" />
                          <span>{t.githubBtn}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
