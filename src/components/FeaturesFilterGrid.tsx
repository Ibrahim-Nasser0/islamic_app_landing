"use client";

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
  Heart,
  MapPin,
  Moon,
  ScrollText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Volume2,
} from "lucide-react";
import { FeaturesMessages } from "@/lib/i18n";
import { OctagonalIconFrame, RubElHizbMark } from "./GeometricMotifs";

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

/**
 * Isolated client island handling interactive category filtering for the 15 features,
 * allowing headings, metrics, comparison table, header, and footer to remain Server Components.
 */
export function FeaturesFilterGrid({
  messages: t,
}: {
  messages: FeaturesMessages;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleItems =
    selectedCategory === "all"
      ? t.items
      : t.items.filter((item) => item.category === selectedCategory);

  return (
    <>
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
            FEATURE_ICONS[item.icon as keyof typeof FEATURE_ICONS] ?? Sparkles;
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
    </>
  );
}
