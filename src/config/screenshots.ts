/**
 * Drop your real device screenshots into `public/screenshots/` and set their paths below
 * to replace the coded artboards with real Honor BRP NX1 captures.
 */
export const appScreenshots = {
  heroLockscreen: null as string | null, // e.g. "/screenshots/adhan_lockscreen.png"
  quranTour: null as string | null,      // e.g. "/screenshots/quran_reader.png"
  prayersTour: null as string | null,    // e.g. "/screenshots/home_prayers.png"
  mosquesTour: null as string | null,    // e.g. "/screenshots/nearby_mosques.png"
  hadithTour: null as string | null,     // e.g. "/screenshots/azkar_hadith.png"
};

/**
 * Returns non-null configured screenshot paths (used for JSON-LD app schema).
 */
export function getConfiguredScreenshotPaths(): string[] {
  return Object.values(appScreenshots).filter(
    (value): value is string => typeof value === "string" && value.trim().length > 0
  );
}
