import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Zad Al-Muslim — Offline Islamic Companion";

function readLogoDataUrl(): string | null {
  try {
    const logoPath = path.join(process.cwd(), "public", "images", "app_logo.png");
    const buffer = fs.readFileSync(logoPath);
    return `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const logoSrc = readLogoDataUrl();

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
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Outer Gold Sanctuary Frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            borderRadius: "28px",
            border: "2px solid rgba(216, 180, 103, 0.35)",
            display: "flex",
          }}
        />

        {/* Top Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {logoSrc && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoSrc}
                alt="Zad Al-Muslim"
                width={84}
                height={84}
                style={{
                  borderRadius: "22px",
                  border: "2px solid rgba(216, 180, 103, 0.65)",
                }}
              />
            )}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "42px",
                  fontWeight: 800,
                  color: "#FBF7EE",
                  letterSpacing: "-0.5px",
                }}
              >
                Zad Al-Muslim
              </span>
              <span
                style={{
                  fontSize: "20px",
                  color: "#E0B866",
                  fontWeight: 600,
                }}
              >
                Sadaqah Jariyah • 100% Free & Ad-Free
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(216, 180, 103, 0.45)",
              background: "rgba(13, 25, 21, 0.85)",
              color: "#F5DFA4",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            Offline-First • Zero Trackers
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "48px",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "#F4EFE4",
              maxWidth: "980px",
            }}
          >
            Infinite Native Lockscreen Adhan, Uthmani Quran & Daily Worship
            Sanctuary
          </div>
          <div
            style={{
              fontSize: "23px",
              color: "#A8BDB4",
              lineHeight: 1.45,
              maxWidth: "920px",
            }}
          >
            Post-Prayer Check-In • Worship Dashboard • 16,674 Offline Hadiths •
            Ramadan, Eid & Hijri Calendar
          </div>
        </div>

        {/* Bottom Metric Pills */}
        <div style={{ display: "flex", gap: "16px" }}>
          {[
            "15 Integrated Features",
            "16,674 Hadiths (FTS5)",
            "Infinite Native Adhan",
            "SHA-256 Verified APK",
          ].map((label) => (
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
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
