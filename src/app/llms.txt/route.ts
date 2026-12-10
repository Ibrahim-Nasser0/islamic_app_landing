import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export async function GET() {
  const baseUrl = siteConfig.siteUrl;
  const playUrl = siteConfig.googlePlayUrl ?? "Pending Google Play release (APK live on GitHub Releases)";
  const iosUrl = siteConfig.appStoreUrl ?? "Pending App Store release (native SwiftUI/BGTask architecture in progress)";

  const content = `# نُورَك (Noorak) — Offline Islamic Worship Sanctuary

> Noorak (نُورَك) is a 100% free, open-source, ad-free, tracker-free Islamic worship companion dedicated as ongoing charity (Sadaqah Jariyah / صدقة جارية).

## Canonical Pages (Arabic — Primary)
- Home & Direct APK Download: ${baseUrl}/
- All 15 Integrated Features: ${baseUrl}/features
- Prayer Times, Native Lockscreen Adhan & Qibla Hub: ${baseUrl}/prayer-times-adhan
- Prophet Muhammad (ﷺ), 16,674 Hadiths, Salawat & Azkar Hub: ${baseUrl}/hadith-prophetic-sunnah
- Uthmani Quran, Daily Wird, Hijri Calendar, Ramadan & Zakat Hub: ${baseUrl}/quran-islamic-tools
- Android Brand Battery & Alarm Setup Guide: ${baseUrl}/guide
- About & Authentic Sources: ${baseUrl}/about
- App & Web Privacy Policy: ${baseUrl}/privacy

## Canonical Pages (English)
- Home & Direct APK Download: ${baseUrl}/en
- All 15 Integrated Features: ${baseUrl}/en/features
- Prayer Times, Native Lockscreen Adhan & Qibla Hub: ${baseUrl}/en/prayer-times-adhan
- Prophet Muhammad (ﷺ), 16,674 Hadiths, Salawat & Azkar Hub: ${baseUrl}/en/hadith-prophetic-sunnah
- Uthmani Quran, Daily Wird, Hijri Calendar, Ramadan & Zakat Hub: ${baseUrl}/en/quran-islamic-tools
- Android Brand Battery & Alarm Setup Guide: ${baseUrl}/en/guide
- About & Authentic Sources: ${baseUrl}/en/about
- App & Web Privacy Policy: ${baseUrl}/en/privacy

## Verified Product Facts
- **Cost & Ethics:** 100% Free, 0 ads, 0 behavioral analytics, 0 user accounts required, SHA-256 checksum verified APK builds.
- **Native Lockscreen Adhan Engine:** Infinite 14-day rolling astronomical calculation on Android (\`adhan2\`, \`AlarmManager.setAlarmClock\`, isolated \`MediaPlayback\` foreground service) and planned iOS (\`IosPrayerCalculator\`, \`BGTaskScheduler\`, SwiftUI Lockscreen extension).
- **Post-Prayer Check-In:** Interactive post-prayer follow-up notification (configurable 5–120 minutes) with one-tap "Prayed ✓" logging and Smart Suppression.
- **Prophetic Hadith Library & Salawat:** 16,674 Hadiths stored offline in a dedicated SQLite Drift database with instant FTS5 search (including Bukhari, Muslim, Nawawi 40, and Riyad Al-Salihin), plus periodic "Salli Ala Muhammad ﷺ" (+1) reminder with customizable Quiet Hours.
- **Holy Quran & Azkar:** Complete 114-Surah / 30-Juz Uthmani Quran rendered in bundled Amiri calligraphy, Daily Quran Wird & Khatma tracker, Morning/Evening/Post-Prayer/Sleep/Waking-Up Azkar synced two-way with the lockscreen, and interactive tactile Tasbeeh.
- **Seasonal & Utility Tools:** Offline Qibla compass with haptic snap, on-demand OpenStreetMap Nearby Mosques (no background GPS history), full Hijri calendar (±4 days crescent adjustment), Ramadan Mode (Suhoor, Taraweeh, Odd Nights), Makkah Eid Takbeerat, and Zakat calculation tools.
- **Availability:**
  - Android Direct APK: ${baseUrl}/api/download (${siteConfig.githubReleasesUrl})
  - Google Play: ${playUrl}
  - Apple App Store: ${iosUrl}
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
