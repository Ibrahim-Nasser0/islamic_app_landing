import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export async function GET() {
  if (!siteConfig.androidPackageId || siteConfig.androidSha256Fingerprints.length === 0) {
    return NextResponse.json(
      {
        configured: false,
        note: "Set NEXT_PUBLIC_ANDROID_PACKAGE_ID and ANDROID_SHA256_CERT_FINGERPRINTS to publish Digital Asset Links.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    [
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: siteConfig.androidPackageId,
          sha256_cert_fingerprints: siteConfig.androidSha256Fingerprints,
        },
      },
    ],
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    }
  );
}
