"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BarChart3,
  BookOpen,
  Check,
  Clock,
  MapPin,
  Moon,
  ScrollText,
} from "lucide-react";
import { appScreenshots } from "@/config/screenshots";
import { CityPrayerPreview, QUICK_CITIES } from "@/data/islamic-data";
import { HomeMessages, Locale } from "@/lib/i18n";
import { AppTourArtboards } from "./AppTourArtboards";
import {
  ManuscriptCorners,
  OctagonalIconFrame,
  RubElHizbMark,
  SectionSanctuaryHeader,
} from "./GeometricMotifs";
import { ScrollReveal } from "./MotionSanctuary";

const TAB_ICONS = {
  quran: BookOpen,
  prayers: Clock,
  worship: BarChart3,
  seasons: Moon,
  mosques: MapPin,
  hadith: ScrollText,
} as const;

export function AppTourSection({
  locale,
  messages: tour,
}: {
  locale: Locale;
  messages: HomeMessages["appTour"];
}) {
  const isAr = locale === "ar";
  const [activeId, setActiveId] = useState<string>(tour.tabs[0].id);
  const [selectedCityId, setSelectedCityId] =
    useState<CityPrayerPreview["id"]>("cairo");

  const activeTab = tour.tabs.find((t) => t.id === activeId) ?? tour.tabs[0];
  const activeCity =
    QUICK_CITIES.find((c) => c.id === selectedCityId) ?? QUICK_CITIES[0];

  const screenshotSrc =
    activeTab.id === "quran"
      ? appScreenshots.quranTour
      : activeTab.id === "prayers"
        ? appScreenshots.prayersTour
        : activeTab.id === "mosques"
          ? appScreenshots.mosquesTour
          : activeTab.id === "hadith"
            ? appScreenshots.hadithTour
            : null;

  return (
    <section
      id="tour"
      className="sanctuary-container sanctuary-section-y scroll-mt-24"
    >
      <ScrollReveal>
        <SectionSanctuaryHeader
          eyebrow={tour.eyebrow}
          title={tour.title}
          subtitle={tour.subtitle}
        />
      </ScrollReveal>

      <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
        <ScrollReveal className="space-y-2.5 lg:col-span-5">
          {tour.tabs.map((tab, idx) => {
            const Icon =
              TAB_ICONS[tab.id as keyof typeof TAB_ICONS] ?? BookOpen;
            const selected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-start transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467] ${
                  selected
                    ? "border-[#D8B467]/65 bg-[#11211B] shadow-sm"
                    : "border-[var(--sanctuary-border)] bg-[#0D1915]/70 hover:border-[#D8B467]/35 hover:bg-[#0D1915]"
                }`}
              >
                <OctagonalIconFrame active={selected}>
                  <Icon className="h-4 w-4" />
                </OctagonalIconFrame>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[#F2EFE9] sm:text-base">
                      <span className="font-latin text-[11px] font-bold text-[#D8B467]/80">
                        0{idx + 1}
                      </span>
                      <span>{tab.title}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-sm border border-[#D8B467]/25 bg-[#07100D] px-2.5 py-0.5 text-[10px] font-semibold text-[#D8B467]">
                      {selected && <RubElHizbMark className="h-2.5 w-2.5" />}
                      <span>{tab.badge}</span>
                    </span>
                  </div>
                  {selected && (
                    <p className="mt-1.5 text-xs leading-relaxed text-[#92A49B]">
                      {tab.headline}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </ScrollReveal>

        <ScrollReveal
          variant="side"
          delayMs={80}
          className="relative overflow-hidden rounded-2xl border border-[#D8B467]/35 bg-[#0D1915] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.3)] sm:p-8 lg:col-span-7"
        >
          <ManuscriptCorners />

          <div className="grid items-center gap-6 sm:grid-cols-12">
            <div className="sm:col-span-6">
              {screenshotSrc ? (
                <div className="overflow-hidden rounded-3xl border border-[#D8B467]/30 bg-[#07100D]">
                  <Image
                    src={screenshotSrc}
                    alt={activeTab.title}
                    width={320}
                    height={640}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ) : (
                <AppTourArtboards
                  activeTabId={activeTab.id}
                  isAr={isAr}
                  tour={tour}
                  activeCity={activeCity}
                  onSelectCity={setSelectedCityId}
                />
              )}
            </div>

            <div className="sm:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D8B467]">
                <RubElHizbMark className="h-3 w-3" />
                <span>{activeTab.badge}</span>
              </span>
              <h3 className="font-sacred mt-1.5 text-xl leading-snug font-bold text-[#F4EFE4] sm:text-2xl">
                {activeTab.headline}
              </h3>
              <ul className="mt-5 space-y-3">
                {activeTab.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#92A49B]"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#2A8772]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              {activeTab.id === "prayers" && (
                <p className="mt-4 text-[11px] font-medium text-[#D8B467]">
                  {tour.citySwitcherLabel}{" "}
                  {QUICK_CITIES.map((c) => (isAr ? c.nameAr : c.nameEn)).join(
                    " • "
                  )}
                </p>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
