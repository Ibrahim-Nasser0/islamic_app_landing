import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "نُورَك | Noorak",
    short_name: "نُورَك",
    description:
      "مواقيت صلاة فلكية دقيقة، أذان أصلي فوق شاشة القفل، أذكار الصباح والمساء، والمصحف الشريف بالرسم العثماني — صدقة جارية بلا إعلانات.",
    start_url: "/",
    display: "standalone",
    background_color: "#07100D",
    theme_color: "#07100D",
    lang: "ar",
    dir: "rtl",
    icons: [
      {
        src: "/images/app_logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
