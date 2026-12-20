import { createFileRoute } from "@tanstack/react-router";
import { FullSite } from "@/components/site/FullSite";

export const Route = createFileRoute("/full-site")({
  head: () => ({
    meta: [
      { title: "Truegauge AI | AI Automation Consultancy, South Africa" },
      {
        name: "description",
        content:
          "Truegauge AI designs and implements measurable AI automation and workflow systems for South African businesses.",
      },
      { property: "og:title", content: "Truegauge AI | AI Automation Consultancy" },
      {
        property: "og:description",
        content:
          "Measured AI automation and workflow implementation for South African businesses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: FullSitePreview,
});

function FullSitePreview() {
  return <FullSite homePath="/full-site" />;
}
