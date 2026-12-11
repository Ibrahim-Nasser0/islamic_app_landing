import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export async function GET() {
  const baseUrl = siteConfig.siteUrl;
  const playLine = siteConfig.googlePlayUrl
    ? `- [Google Play Store](${siteConfig.googlePlayUrl}): Official Android store listing for Noorak.`
    : `- [Android Direct APK Download](${baseUrl}/api/download): Auto-matched device APK download (Google Play listing pending).`;
  const iosLine = siteConfig.appStoreUrl
    ? `- [Apple App Store](${siteConfig.appStoreUrl}): Official iOS store listing for Noorak.`
    : `- [Native Engine & Platform Architecture](${baseUrl}/en/about): Details on Android native Adhan engine and planned iOS SwiftUI/BGTask release.`;

  const content = `# نُورَك (Noorak) — Offline Islamic Worship Sanctuary

> Noorak (نُورَك) is a 100% free, open-source, ad-free, tracker-free Islamic worship companion dedicated as ongoing charity (Sadaqah Jariyah / صدقة جارية).

Noorak combines a native lockscreen Adhan engine (14-day rolling astronomical calculation on Android via \`adhan2\`, \`AlarmManager.setAlarmClock\`, and isolated \`MediaPlayback\` foreground service), a 16,674-Hadith offline SQLite FTS5 library (Bukhari, Muslim, Nawawi 40, Riyad Al-Salihin), the complete 114-Surah Uthmani Quran in bundled Amiri calligraphy, synchronized Morning/Evening/Post-Prayer/Sleep Azkar, offline Qibla compass, on-demand OpenStreetMap Nearby Mosques, Hijri calendar, Ramadan Mode, and Zakat calculator — with zero ads, zero tracking, zero accounts, and SHA-256 verified APK builds.

## Arabic Pages (Primary)

- [الصفحة الرئيسية وتحميل نُورَك](${baseUrl}/): Home page, interactive app tour, native Adhan reliability, SHA-256 verified APK downloads, and release timeline.
- [جميع مميزات نُورَك (15 ميزة متكاملة)](${baseUrl}/features): Complete catalog of all 15 integrated offline Islamic worship features and capability comparison.
- [مواقيت الصلاة والأذان الأصيل واتجاه القبلة](${baseUrl}/prayer-times-adhan): Deep dive into offline prayer calculation, native lockscreen Adhan alarms, post-prayer check-in, and Qibla compass.
- [السنة النبوية و16,674 حديثاً شريفاً والصلاة على النبي والأذكار](${baseUrl}/hadith-prophetic-sunnah): Verified offline Hadith library with instant FTS5 search, Salawat reminder with Quiet Hours, and daily Azkar.
- [القرآن الكريم بالرسم العثماني والأدوات الإسلامية](${baseUrl}/quran-islamic-tools): Full 30-Juz Uthmani Quran, Daily Wird & Khatma tracker, Hijri calendar, Ramadan Mode, Eid Takbeerat, and Zakat tools.
- [دليل ضبط الأذان والبطارية للهواتف](${baseUrl}/guide): Step-by-step OEM Android battery & exact alarm setup guide (Samsung, Xiaomi, Huawei, Oppo, Realme, Vivo, OnePlus).
- [عن نُورَك والمصادر الشرعية الموثوقة](${baseUrl}/about): Project story, Sadaqah Jariyah mission, and authentic Islamic data provenance.
- [سياسة الخصوصية (التطبيق والموقع)](${baseUrl}/privacy): Zero-tracking privacy charter for both the Noorak mobile app and official website.

## English Pages

- [Noorak Home & Direct APK Download](${baseUrl}/en): Official English landing page, interactive tour, native Adhan showcase, and direct device-matched APK download.
- [All 15 Integrated Features](${baseUrl}/en/features): Complete overview of Noorak's offline Islamic features and comparison matrix.
- [Prayer Times, Native Lockscreen Adhan & Qibla Hub](${baseUrl}/en/prayer-times-adhan): Technical guide to astronomical prayer schedules, lockscreen Adhan alarms, and offline Qibla.
- [Prophetic Hadith Library (16,674 Hadiths), Salawat & Azkar Hub](${baseUrl}/en/hadith-prophetic-sunnah): Offline Sahih Bukhari, Muslim, Nawawi 40, Riyad Al-Salihin, Salawat reminders, and daily Azkar.
- [Uthmani Quran, Daily Wird, Hijri Calendar & Ramadan Tools Hub](${baseUrl}/en/quran-islamic-tools): Complete Uthmani Quran reader, Wird tracker, Hijri calendar, Ramadan Mode, and Zakat calculator.
- [Android Brand Battery & Alarm Setup Guide](${baseUrl}/en/guide): OEM setup steps to ensure reliable lockscreen Adhan across Android manufacturers.
- [About Noorak & Authentic Sources](${baseUrl}/en/about): Mission, open-source transparency, and verified scholarly sources.
- [Privacy Policy (App & Website)](${baseUrl}/en/privacy): Strict no-ads, no-analytics, no-account privacy guarantee.

## Downloads & Distribution

- [Auto-Matched Direct APK Endpoint](${baseUrl}/api/download): Redirects to the latest SHA-256 verified APK matching the device CPU architecture (\`arm64-v8a\`, \`armeabi-v7a\`, \`x86_64\`, or \`universal\`).
- [GitHub Latest Release](${siteConfig.githubReleasesUrl}): Official GitHub release binaries, release notes, and \`checksums.txt\` for SHA-256 verification.
- [All GitHub Releases](${siteConfig.githubAllReleasesUrl}): Complete release archive and changelog history.
${playLine}
${iosLine}

## Optional

- [XML Sitemap](${baseUrl}/sitemap.xml): Canonical bilingual sitemap of all indexed Arabic and English URLs.
- [Robots Policy](${baseUrl}/robots.txt): Crawler directives and sitemap declaration.
- [Source Repository (GitHub)](${siteConfig.githubRepoUrl}): Public open-source repository for Noorak.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
