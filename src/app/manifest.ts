import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rocky Mountain Travel",
    short_name: "Rocky Travel",
    description:
      "Rocky Mountain Travel by Banff Local Connect — 畅游落基，自在探索。Explore More. Experience More. Travel Better.",
    start_url: "/zh",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    theme_color: "#164232",
    background_color: "#fafaf8",
    lang: "zh-CN",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
