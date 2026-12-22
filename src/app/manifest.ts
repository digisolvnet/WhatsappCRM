import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DIGISOLVNET — WhatsApp CRM",
    short_name: "DIGISOLVNET WaCRM",
    description:
      "Official WhatsApp Business CRM, Shared Team Inbox, Broadcasts, AI Agent & Sales Pipelines.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#10b981",
    orientation: "any",
    icons: [
      {
        src: "/brand-icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
