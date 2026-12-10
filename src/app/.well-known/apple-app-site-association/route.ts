import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export async function GET() {
  if (!siteConfig.iosTeamId || !siteConfig.iosBundleId) {
    return NextResponse.json(
      {
        configured: false,
        note: "Set IOS_TEAM_ID and NEXT_PUBLIC_IOS_BUNDLE_ID to publish Apple Universal Links.",
      },
      { status: 404 }
    );
  }

  const appId = `${siteConfig.iosTeamId}.${siteConfig.iosBundleId}`;

  return NextResponse.json(
    {
      applinks: {
        apps: [],
        details: [
          {
            appIDs: [appId],
            components: [
              { "/": "/*" },
            ],
          },
        ],
      },
    },
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    }
  );
}
