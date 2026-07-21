import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ProllyCode — Free Developer Tools",
    short_name: "ProllyCode",
    description: "Free, fast, browser-based developer tools.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a0a0a",
    icons: [],
  };
}
