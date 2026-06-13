import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Satoya & Co." },
      { name: "description", content: "Field notes from the studio: maker visits, seasonal pairings, and behind-the-shelf updates." },
      { property: "og:title", content: "Journal — Satoya & Co." },
      { property: "og:description", content: "Field notes from the studio." },
    ],
  }),
  component: Journal,
});

function Journal() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <section className="max-w-4xl mx-auto px-6 lg:px-10 pt-20 pb-24 w-full">
        <p className="eyebrow">Field notes</p>
        <h1 className="font-display text-5xl sm:text-6xl mt-3">Journal.</h1>
        <p className="mt-6 text-muted-foreground max-w-2xl">
          Maker visits, seasonal pairings, and behind-the-shelf updates. The
          first entries will be published alongside the launch.
        </p>
        <div className="mt-16 border border-dashed border-border rounded-md p-12 text-center">
          <p className="font-display text-2xl">No entries yet.</p>
          <p className="mt-2 text-sm text-muted-foreground">Coming with launch.</p>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
