
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },

    sitemap: "https://cg29solutions.in/sitemap.xml",
    host: "https://cg29solutions.in",
  };
}
