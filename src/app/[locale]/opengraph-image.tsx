import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { resolveLocale } from "@/lib/i18n";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "نُورَك | Noorak — Offline Islamic Companion";

function readFontBuffer(
  fontFile: "Cairo-Bold.ttf" | "Cairo-SemiBold.ttf"
): ArrayBuffer | null {
  try {
    const absPath = path.join(process.cwd(), "src", "assets", "fonts", fontFile);
    const buf = fs.readFileSync(absPath);
    return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
  } catch {
    return null;
  }
}

function readLogoDataUrl(): string | null {
  try {
    const logoPath = path.join(process.cwd(), "public", "images", "app_logo.png");
    const buffer = fs.readFileSync(logoPath);
    return `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

/**
 * Satori places inline multi-word RTL strings in LTR visual order.
 * Splitting Arabic phrases on ASCII spaces inside a `row-reverse` flex wrap container
 * renders natural right-to-left reading flow; Latin phrases joined with NBSP (\u00A0) stay intact.
 */
function RtlTextFlow({
  text,
  style,
}: {
  text: string;
  style?: Record<string, string | number>;
}) {
  const words = text.split(" ").filter(Boolean);
  return (
    <div
      dir="rtl"
      style={{
        display: "flex",
        flexDirection: "row-reverse",
        flexWrap: "wrap",
        alignItems: "center",
        columnGap: "0.22em",
        rowGap: "0.08em",
        ...style,
      }}
    >
      {words.map((word, index) => (
        <span key={`${index}-${word}`} style={{ display: "flex" }}>
          {word}
        </span>
      ))}
    </div>
  );
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const isAr = locale === "ar";

  const logoSrc = readLogoDataUrl();
  const cairoBold = readFontBuffer("Cairo-Bold.ttf");
  const cairoSemiBold = readFontBuffer("Cairo-SemiBold.ttf");

  const fonts: NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"] =
    [];
  if (cairoBold) {
    fonts.push({
      name: "Cairo",
      data: cairoBold,
      weight: 700,
      style: "normal",
    });
  }
  if (cairoSemiBold) {
    fonts.push({
      name: "Cairo",
      data: cairoSemiBold,
      weight: 600,
      style: "normal",
    });
  }

  const copy = isAr
    ? {
        brand: "نورك",
        badge: "صدقة جارية • مجاني 100% بلا إعلانات",
        pill: "بدون نت • صفر تتبع",
        headline: "مواقيت الصلاة، أذان شاشة القفل، القرآن الكريم وأحاديث النبي",
        subline:
          "أذان أصلي لا ينقطع • المصحف العثماني • أذكار الصباح والمساء • التقويم الهجري",
        pills: [
          "15 ميزة متكاملة",
          "16,674 حديث نبوي",
          "أذان أصلي لانهائي",
          "بصمة أمان SHA-256",
        ],
      }
    : {
        brand: "Noorak",
        badge: "Sadaqah Jariyah • 100% Free & Ad-Free",
        pill: "Offline-First • Zero Trackers",
        headline:
          "Native Lockscreen Adhan, Uthmani Quran, 16,674 Hadiths & Azkar",
        subline:
          "Infinite Lockscreen Adhan Engine • Post-Prayer Check-In • Salawat Reminder • Hijri & Qibla",
        pills: [
          "15 Integrated Features",
          "16,674 Hadiths (FTS5)",
          "Infinite Native Adhan",
          "SHA-256 Verified APK",
        ],
      };

  const hasCairo = fonts.length > 0;
  const headlineText = copy.headline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px 64px",
          background:
            "linear-gradient(135deg, #07100D 0%, #0D231C 52%, #133B31 100%)",
          color: "#F4EFE4",
          fontFamily: hasCairo ? "Cairo" : "sans-serif",
          position: "relative",
        }}
      >
        {/* Outer Gold Sanctuary Frame */}
        <div
          style={{
            position: "absolute",
            top: "22px",
            right: "22px",
            bottom: "22px",
            left: "22px",
            borderRadius: "28px",
            border: "2px solid rgba(216, 180, 103, 0.35)",
            display: "flex",
          }}
        />

        {/* Top Header */}
        <div
          style={{
            display: "flex",
            flexDirection: isAr ? "row-reverse" : "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: isAr ? "row-reverse" : "row",
              alignItems: "center",
              gap: "20px",
            }}
          >
            {logoSrc && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoSrc}
                alt={copy.brand}
                width={84}
                height={84}
                style={{
                  borderRadius: "22px",
                  border: "2px solid rgba(216, 180, 103, 0.65)",
                }}
              />
            )}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: isAr ? "flex-end" : "flex-start",
              }}
            >
              {isAr ? (
                <RtlTextFlow
                  text={copy.brand}
                  style={{
                    fontSize: "42px",
                    fontWeight: 700,
                    color: "#FBF7EE",
                  }}
                />
              ) : (
                <span
                  style={{
                    fontSize: "42px",
                    fontWeight: 700,
                    color: "#FBF7EE",
                  }}
                >
                  {copy.brand}
                </span>
              )}
              {isAr ? (
                <RtlTextFlow
                  text={copy.badge}
                  style={{
                    fontSize: "20px",
                    color: "#E0B866",
                    fontWeight: 600,
                  }}
                />
              ) : (
                <span
                  style={{
                    fontSize: "20px",
                    color: "#E0B866",
                    fontWeight: 600,
                  }}
                >
                  {copy.badge}
                </span>
              )}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexShrink: 0,
              whiteSpace: "nowrap",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(216, 180, 103, 0.45)",
              background: "rgba(13, 25, 21, 0.85)",
              color: "#F5DFA4",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            {isAr ? (
              <RtlTextFlow text={copy.pill} style={{ flexWrap: "nowrap" }} />
            ) : (
              copy.pill
            )}
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            alignItems: isAr ? "flex-end" : "flex-start",
          }}
        >
          {isAr ? (
            <RtlTextFlow
              text={headlineText}
              style={{
                fontSize: "44px",
                fontWeight: 700,
                lineHeight: 1.35,
                color: "#F4EFE4",
                maxWidth: "1040px",
              }}
            />
          ) : (
            <div
              style={{
                fontSize: "46px",
                fontWeight: 700,
                lineHeight: 1.25,
                color: "#F4EFE4",
                maxWidth: "1020px",
              }}
            >
              {headlineText}
            </div>
          )}

          {isAr ? (
            <RtlTextFlow
              text={copy.subline}
              style={{
                fontSize: "22px",
                color: "#A8BDB4",
                lineHeight: 1.45,
                maxWidth: "980px",
                fontWeight: 600,
              }}
            />
          ) : (
            <div
              style={{
                fontSize: "22px",
                color: "#A8BDB4",
                lineHeight: 1.45,
                maxWidth: "960px",
                fontWeight: 600,
              }}
            >
              {copy.subline}
            </div>
          )}
        </div>

        {/* Bottom Metric Pills */}
        <div
          style={{
            display: "flex",
            flexDirection: isAr ? "row-reverse" : "row",
            gap: "16px",
          }}
        >
          {copy.pills.map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 20px",
                borderRadius: "16px",
                border: "1px solid rgba(216, 180, 103, 0.35)",
                background: "rgba(7, 16, 13, 0.72)",
                color: "#F5DFA4",
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              {isAr ? <RtlTextFlow text={label} /> : label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
    }
  );
}
