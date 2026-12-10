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
  return (
    <section
      id="features"
      className="sanctuary-container sanctuary-section-y scroll-mt-24"
    >
      <SectionSanctuaryHeader
        eyebrow={section.eyebrow}
        title={section.title}
        subtitle={section.subtitle}
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {section.cards.map((card) => {
          const Icon = CARD_ICONS[card.id as keyof typeof CARD_ICONS];
          if (card.featured) {
            return (
              <div
                key={card.id}
                className="relative overflow-hidden rounded-3xl border border-[var(--sanctuary-gold)]/40 bg-gradient-to-br from-[#0F2620] via-[#133B31] to-[#1B5E4F] p-7 text-white shadow-sm md:col-span-2"
              >
                <ManuscriptCorners color="rgba(224, 184, 102, 0.45)" />
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#E0B866]/40 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#E0B866]">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{card.badge}</span>
                  </div>
                  <EqualizerBars active />
                </div>
                <h3 className="font-sacred mt-4 text-2xl font-bold leading-snug text-[#FBF7EE] sm:text-3xl">
                  {card.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                  {card.desc}
                </p>
                {card.techBadges && card.techBadges.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#E0B866]">
                    {card.techBadges.map((badge, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 font-medium"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-3xl border border-[var(--sanctuary-border)] bg-[var(--sanctuary-surface)] p-6 transition-colors hover:border-[var(--sanctuary-gold)]/55"
            >
              <div>
                <div className="flex items-center justify-between">
                  <OctagonalIconFrame>
                    <Icon className="h-4 w-4 text-[#E0B866]" />
                  </OctagonalIconFrame>
                  <span className="rounded-full border border-[#D8B467]/15 bg-[var(--sanctuary-surface-alt)] px-3 py-1 text-[11px] font-semibold text-[var(--sanctuary-muted)]">
                    {card.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[var(--sanctuary-ink)]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--sanctuary-muted)]">
                  {card.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        <Link
          href={buildLocalizedPath(locale, "/features")}
          className={`inline-flex min-h-12 items-center gap-2 rounded-2xl px-6 py-3 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467] sm:text-sm ${SANCTUARY_SECONDARY_BTN}`}
        >
          <span>{section.exploreAllCta}</span>
          <ArrowIcon className="h-4 w-4 text-[#D8B467]" />
        </Link>

        {topicLinks && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Link
              href={buildLocalizedPath(locale, "/prayer-times-adhan")}
              className="rounded-full border border-[#D8B467]/20 bg-[#0D1915] px-3.5 py-1.5 text-xs font-medium text-[#A9BBB2] transition-colors hover:border-[#D8B467]/45 hover:text-[#F6E2A8]"
            >
              {topicLinks.prayer}
            </Link>
            <Link
              href={buildLocalizedPath(locale, "/hadith-prophetic-sunnah")}
              className="rounded-full border border-[#D8B467]/20 bg-[#0D1915] px-3.5 py-1.5 text-xs font-medium text-[#A9BBB2] transition-colors hover:border-[#D8B467]/45 hover:text-[#F6E2A8]"
            >
              {topicLinks.hadith}
            </Link>
            <Link
              href={buildLocalizedPath(locale, "/quran-islamic-tools")}
              className="rounded-full border border-[#D8B467]/20 bg-[#0D1915] px-3.5 py-1.5 text-xs font-medium text-[#A9BBB2] transition-colors hover:border-[#D8B467]/45 hover:text-[#F6E2A8]"
            >
              {topicLinks.quran}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
