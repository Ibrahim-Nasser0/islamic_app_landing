/**
 * Structured App Store Optimization (ASO) metadata for Google Play Console and App Store Connect.
 * Character caps strictly reflect official store enforcement (including diacritics/punctuation):
 * - Google Play: Title <= 30, Short Description <= 80, Full Description <= 4000
 * - Apple App Store: Name <= 30, Subtitle <= 30, Keywords <= 100 (comma-separated, no extra spaces, no duplicates from Name/Subtitle)
 */

export const ASO_LIMITS = {
  playTitleMax: 30,
  playShortMax: 80,
  playFullMax: 4000,
  iosNameMax: 30,
  iosSubtitleMax: 30,
  iosKeywordsMax: 100,
} as const;

export interface PlayStoreListing {
  locale: "ar" | "en-US";
  title: string;
  shortDescription: string;
  fullDescription: string;
}

export interface AppStoreListing {
  locale: "ar-SA" | "en-US";
  name: string;
  subtitle: string;
  keywords: string;
  promotionalText: string;
  description: string;
}

export const GOOGLE_PLAY_LISTINGS: Record<"ar" | "en", PlayStoreListing> = {
  ar: {
    locale: "ar",
    title: "نورك: صلاة وأذان وقرآن وحديث",
    shortDescription:
      "مواقيت الصلاة وأذان شاشة القفل، المصحف، 16,674 حديث وأذكار بلا إعلانات",
    fullDescription: `تطبيق «نورك» هو رفيقك اليومي الشامل للصلاة والأذان والقرآن الكريم والأحاديث النبوية والأذكار — صُمّم ليكون صدقة جارية مجانية 100% خالية تماماً من الإعلانات أو التتبّع التجاري، ويعمل دون إنترنت في كل عباداتك الأساسية.

★ لماذا يطمئن المسلم إلى تطبيق نورك؟
• 0 إعلانات، 0 اشتراكات، 0 حزم تتبع، وبدون إنشاء حساب.
• أذان أصلي (Native) لا ينقطع فوق شاشة القفل حتى لو لم تفتح التطبيق لأسابيع.
• كل النصوص القرآنية والأحاديث والأذكار محفوظة محلياً على جهازك فقط.

🕌 الصلاة والأذان وشاشة القفل
• محرك أذان لانهائي بلا إنترنت يجدد جدول 14 يوماً تلقائياً بدقة فلكية تامة (adhan2).
• يصدح الأذان كاملاً فوق شاشة القفل بأصوات مختارة (الحرم المكي، عبد الباسط، العفاسي) مع عرض دعاء ما بعد الأذان وزر إيقاف واضح.
• إشعار متابعة الصلاة بعد الأذان (5 إلى 120 دقيقة) بزر «صلّيت ✓» مع كتم ذكي تلقائي إذا سجّلت صلاتك مسبقاً.
• تنبيه ما قبل الأذان (5 / 10 / 15 دقيقة) بصوت عربي ناطق باسم الصلاة القادمة أو نغمة هادئة.
• بوصلة القبلة التفاعلية باهتزاز لمسي عند المحاذاة مع مكة، ودليل المساجد القريبة (عند الطلب فقط عبر OpenStreetMap).

📖 المصحف الشريف والأحاديث النبوية والأذكار
• المصحف العثماني كاملاً (114 سورة و30 جزءاً) بخط Amiri المريح مع البحث وحفظ الموضع ومتتبع الوِرد اليومي والختمة.
• موسوعة محلية تضم 16,674 حديثاً نبوياً من صحيح البخاري ومسلم وكتب السنة ببحث فوري (FTS5) دون إنترنت.
• تذكير دوري لطيف بـ «صلِّ على محمد ﷺ» بساعات هدوء قابلة للتعديل وعداد (+1) مباشر.
• أذكار الصباح والمساء وما بعد الصلاة، مع فصل أذكار النوم عن الاستيقاظ ومزامنة شاشة القفل، ومكتبة الأدعية، وسبحة إلكترونية بوضعَي الحر والوِرد.

🌙 المواسم الإسلامية والمتابعة
• لوحة إحصاءات العبادات اليومية للصلوات الخمس والصيام والذكر وسلاسل الالتزام.
• تقويم هجري كامل مع ضبط تحرّي الهلال (±4 أيام) ليتوافق مع بلدك.
• وضع رمضان بإمساكية فلكية وتنبيهات السحور والتراويح والوتر، ومشغّل تكبيرات العيد، وحاسبة الزكاة.`,
  },
  en: {
    locale: "en-US",
    title: "Noorak: Adhan, Quran & Hadith",
    shortDescription:
      "Lockscreen Adhan, Uthmani Quran, 16,674 Hadiths, Azkar & Qibla — zero ads.",
    fullDescription: `Noorak is your calm, offline-first Islamic sanctuary for accurate prayer times, reliable native lockscreen Adhan, the Uthmani Holy Quran, Prophetic Hadiths, and daily Azkar — built as an open-source ongoing charity (Sadaqah Jariyah) with 100% zero ads and zero trackers.

★ Why Noorak?
• Zero ads, zero subscriptions, zero behavioral tracking, and no account required.
• True native Adhan playback over the lockscreen that self-replenishes even if you do not open the app for weeks.
• Your Quran reading, prayers, and Dhikr stay strictly private on your device.

🕌 Prayer Times & Unbreakable Lockscreen Adhan
• Infinite offline astronomical scheduling via adhan2 + AlarmManager.setAlarmClock across major global calculation methods.
• Full Adhan voices (Makkah Sanctuary, Abdulbasit, Al-Afasy) on a protected USAGE_ALARM channel with post-Adhan Dua display.
• Interactive Post-Prayer Check-In (5–120 minutes after Adhan) with one-tap "Prayed ✓" logging and automatic Smart Suppression.
• Pre-Adhan preparation alerts (5 / 10 / 15 minutes) featuring spoken prayer names or gentle chimes.
• Haptic Qibla compass and strictly on-demand OpenStreetMap Nearby Mosques finder (1km / 3km / 5km).

📖 Uthmani Quran, 16,674 Hadiths & Azkar
• Complete 114-Surah / 30-Juz Uthmani Quran in bundled Amiri calligraphy with Daily Wird and Khatma tracking.
• Dedicated offline Drift SQLite catalog storing 16,674 Hadiths (Bukhari, Muslim, Nawawi 40, Riyad al-Salihin) with millisecond FTS5 search.
• Periodic "Salli Ala Muhammad ﷺ" (+1) Salawat reminder with customizable Quiet Hours.
• Time-aware Azkar (Morning, Evening, Post-Prayer, plus separated Sleep & Waking-Up sets) synced two-way with the lockscreen, categorized Duas, and dual-mode tactile Tasbeeh.

🌙 Worship Stats, Hijri Calendar & Seasonal Tools
• Private Worship Dashboard for 5 daily prayers, fasting, Tasbeeh, Salawat, and Khatma streaks.
• Complete Hijri Calendar with ±4 days crescent sighting adjustment.
• Ramadan Imsakiyah (Suhoor, Taraweeh & Odd Night alerts), Makkah Eid Takbeerat, and local Zakat calculation.`,
  },
};

export const APPLE_APP_STORE_LISTINGS: Record<"ar" | "en", AppStoreListing> = {
  ar: {
    locale: "ar-SA",
    name: "نورك - صلاة وأذان وقرآن",
    subtitle: "أحاديث النبي والأذكار والقبلة",
    keywords:
      "صلوات,مواقيت,اسلام,مسلم,رمضان,سنة,بخاري,محمد,صحيح,حصن,دعاء,تفسير,زكاة,تسبيح,هجري,مسجد,مصحف",
    promotionalText:
      "صدقة جارية بلا إعلانات أو تتبّع: مواقيت الصلاة، أذان شاشة القفل، المصحف العثماني، 16,674 حديثاً ببحث فوري، وتذكير الصلاة على النبي ﷺ.",
    description: GOOGLE_PLAY_LISTINGS.ar.fullDescription,
  },
  en: {
    locale: "en-US",
    name: "Noorak: Adhan, Quran & Hadith",
    subtitle: "Prayer Times, Azkar & Qibla",
    keywords:
      "prophet,muhammad,islam,muslim,salat,ramadan,sunnah,bukhari,salawat,hisn,dua,zikr,hijri,zakat,mosque",
    promotionalText:
      "100% free, ad-free Islamic sanctuary: offline astronomical prayer times, lockscreen Adhan, 114-Surah Uthmani Quran, 16,674 Hadiths (FTS5), and daily Azkar.",
    description: GOOGLE_PLAY_LISTINGS.en.fullDescription,
  },
};

export function validateAsoMetadata(): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  for (const [lang, item] of Object.entries(GOOGLE_PLAY_LISTINGS)) {
    if (item.title.length > ASO_LIMITS.playTitleMax) {
      errors.push(`Play ${lang} title exceeds ${ASO_LIMITS.playTitleMax} chars`);
    }
    if (item.shortDescription.length > ASO_LIMITS.playShortMax) {
      errors.push(
        `Play ${lang} shortDescription exceeds ${ASO_LIMITS.playShortMax} chars`
      );
    }
    if (item.fullDescription.length > ASO_LIMITS.playFullMax) {
      errors.push(
        `Play ${lang} fullDescription exceeds ${ASO_LIMITS.playFullMax} chars`
      );
    }
  }

  for (const [lang, item] of Object.entries(APPLE_APP_STORE_LISTINGS)) {
    if (item.name.length > ASO_LIMITS.iosNameMax) {
      errors.push(`iOS ${lang} name exceeds ${ASO_LIMITS.iosNameMax} chars`);
    }
    if (item.subtitle.length > ASO_LIMITS.iosSubtitleMax) {
      errors.push(
        `iOS ${lang} subtitle exceeds ${ASO_LIMITS.iosSubtitleMax} chars`
      );
    }
    if (item.keywords.length > ASO_LIMITS.iosKeywordsMax) {
      errors.push(
        `iOS ${lang} keywords exceeds ${ASO_LIMITS.iosKeywordsMax} chars`
      );
    }
    if (/\s/.test(item.keywords)) {
      errors.push(`iOS ${lang} keywords should use commas without whitespace`);
    }
  }

  return { valid: errors.length === 0, errors };
}
