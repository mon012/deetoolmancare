import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/adjustable-bulb-changer/", "/door-draft-stopper/", "/contactus/", "/privacy/", "/terms/"];
  const lastModified = new Date();
  return routes.map((route) => ({ url: `https://deetoolmancare.com${route || "/"}`, lastModified, changeFrequency: route ? "monthly" : "weekly", priority: route ? 0.8 : 1 }));
}
