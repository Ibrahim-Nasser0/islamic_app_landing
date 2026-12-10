import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  BookOpen,
  Clock,
  Compass,
  Heart,
  MapPin,
} from "lucide-react";
import {
  buildLocalizedPath,
  CommonMessages,
  HomeMessages,
  Locale,
} from "@/lib/i18n";
import {
  EqualizerBars,
  ManuscriptCorners,
  OctagonalIconFrame,
  SANCTUARY_SECONDARY_BTN,
  SectionSanctuaryHeader,
} from "./GeometricMotifs";
import { ScrollReveal } from "./MotionSanctuary";

const CARD_ICONS = {
  native: BellRing,
  quran: BookOpen,
  azkar: Heart,
  prayers: Clock,
  qibla: Compass,
  mosques: MapPin,
} as const;

export function FeaturesBento({
  locale,
  section,
  topicLinks,
}: {
  locale: Locale;
  section: HomeMessages["featuresSection"];
  topicLinks?: CommonMessages["footer"]["topicLinks"];
}) {
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;
  const flagshipCard = section.cards.find((c) => c.featured) ?? section.cards[0];
  const secondaryCards = section.cards.filter((c) => c.id !== flagshipCard?.id);
  const FlagshipIcon =
    CARD_ICONS[flagshipCard?.id as keyof typeof CARD_ICONS] ?? BellRing;

  return (
    <section
      id="features"
      className="sanctuary-container sanctuary-section-y scroll-mt-24"
    >
      <ScrollReveal>
        <SectionSanctuaryHeader
          eyebrow={section.eyebrow}
          title={section.title}
          subtitle={section.subtitle}
        />
      </ScrollReveal>

      {/* Tier 1: Full-Width Architectural Native Sanctuary Plaque */}
      {flagshipCard && (
        <ScrollReveal delayMs={60} className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-[#D8B467]/45 bg-gradient-to-br from-[#0F2620] via-[#133B31] to-[#1B5E4F] p-6 text-white shadow-[0_14px_38px_rgba(0,0,0,0.3)] sm:p-8 lg:p-10">
            <ManuscriptCorners color="rgba(224, 184, 102, 0.45)" />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-sm border border-[#E0B866]/45 bg-[#081511]/60 px-3.5 py-1.5 text-xs font-bold text-[#E0B866]">
                <FlagshipIcon className="h-3.5 w-3.5" />
                <span>{flagshipCard.badge}</span>
              </div>
              <EqualizerBars active />
            </div>

            <div className="mt-5 grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="font-sacred text-2xl leading-snug font-bold text-[#FBF7EE] sm:text-3xl">
                  {flagshipCard.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                  {flagshipCard.desc}
                </p>
              </div>

              {flagshipCard.techBadges && flagshipCard.techBadges.length > 0 && (
                <div className="flex flex-col gap-2 text-xs text-[#E0B866] lg:col-span-5">
                  {flagshipCard.techBadges.map((badge, idx) => (
                    <div
                      key={badge}
                      className="flex items-center gap-2.5 rounded-sm border border-[#E0B866]/25 bg-[#081511]/55 px-3.5 py-2 font-medium"
                    >
                      <span className="font-latin text-[10px] font-bold text-[#F5DFA4]/70">
                        0{idx + 1}
                      </span>
                      <span className="h-3 w-px bg-[#E0B866]/30" />
                      <span>{badge}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* Tier 2: Numbered Architectural Editorial Matrix (Replaces Generic Bento Grid) */}
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-5">
        {secondaryCards.map((card, idx) => {
          const Icon = CARD_ICONS[card.id as keyof typeof CARD_ICONS] ?? Clock;
          const stepNumber = `0${idx + 1}`;
          const isLastOdd =
            secondaryCards.length % 2 === 1 &&
            idx === secondaryCards.length - 1;

          return (
            <ScrollReveal
              key={card.id}
              delayMs={idx * 70}
              className={isLastOdd ? "md:col-span-2" : ""}
            >
              <div className="group flex h-full flex-col justify-between rounded-xl border border-[var(--sanctuary-border)] bg-[var(--sanctuary-surface)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sanctuary-gold)]/55 hover:bg-[#101F1A]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <OctagonalIconFrame>
                        <Icon className="h-4 w-4 text-[#E0B866]" />
                      </OctagonalIconFrame>
                      <span className="font-latin rounded-sm border border-[#D8B467]/25 bg-[#07100D] px-2 py-0.5 text-[11px] font-bold tracking-wider text-[#D8B467]">
                        {stepNumber}
                      </span>
                    </div>

                    <span className="rounded-sm border border-[#D8B467]/20 bg-[var(--sanctuary-surface-alt)] px-3 py-1 text-[11px] font-semibold text-[#D8B467]">
                      {card.badge}
                    </span>
                  </div>

                  <div className="mt-4 h-px w-14 bg-gradient-to-r from-[#D8B467]/60 to-transparent transition-all duration-300 group-hover:w-24 rtl:bg-gradient-to-l" />

                  <h3 className="mt-4 text-lg font-bold text-[var(--sanctuary-ink)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--sanctuary-muted)]">
                    {card.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal delayMs={120}>
        <div className="mt-9 flex flex-col items-center gap-4">
          <Link
            href={buildLocalizedPath(locale, "/features")}
            className={`inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467] sm:text-sm ${SANCTUARY_SECONDARY_BTN}`}
          >
            <span>{section.exploreAllCta}</span>
            <ArrowIcon className="h-4 w-4 text-[#D8B467]" />
          </Link>

          {topicLinks && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Link
                href={buildLocalizedPath(locale, "/prayer-times-adhan")}
                className="rounded-sm border border-[#D8B467]/20 bg-[#0D1915] px-3.5 py-1.5 text-xs font-medium text-[#A9BBB2] transition-colors hover:border-[#D8B467]/45 hover:text-[#F6E2A8]"
              >
                {topicLinks.prayer}
              </Link>
              <Link
                href={buildLocalizedPath(locale, "/hadith-prophetic-sunnah")}
                className="rounded-sm border border-[#D8B467]/20 bg-[#0D1915] px-3.5 py-1.5 text-xs font-medium text-[#A9BBB2] transition-colors hover:border-[#D8B467]/45 hover:text-[#F6E2A8]"
              >
                {topicLinks.hadith}
              </Link>
              <Link
                href={buildLocalizedPath(locale, "/quran-islamic-tools")}
                className="rounded-sm border border-[#D8B467]/20 bg-[#0D1915] px-3.5 py-1.5 text-xs font-medium text-[#A9BBB2] transition-colors hover:border-[#D8B467]/45 hover:text-[#F6E2A8]"
              >
                {topicLinks.quran}
              </Link>
            </div>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
