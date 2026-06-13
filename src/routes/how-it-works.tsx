import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — Satoya & Co." },
      { name: "description", content: "How the members-only local subscription mall works: pick a collection, choose a cadence, receive curated boxes from regional makers." },
      { property: "og:title", content: "How it works — Satoya & Co." },
      { property: "og:description", content: "Pick a collection, choose a cadence, receive curated boxes." },
    ],
  }),
  component: HowItWorks,
});

const steps = [
  { n: "01", title: "Choose a collection", body: "Browse pantry, cellar, garden or atelier — each grouped and managed by the studio." },
  { n: "02", title: "Pick your cadence", body: "Monthly, bi-monthly, or seasonal. Skip or pause from your member dashboard." },
  { n: "03", title: "Receive, slowly", body: "Boxes ship from origin. Open a note from the maker. Live with it for a while." },
];

function HowItWorks() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <section className="max-w-4xl mx-auto px-6 lg:px-10 pt-20 pb-10 w-full">
        <p className="eyebrow">Membership notes</p>
        <h1 className="font-display text-5xl sm:text-6xl mt-3 leading-tight">
          A quiet mall, on your cadence.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
          We're a small studio that runs the mall like a curator runs a gallery —
          a considered shelf, rotated by collection. Memberships are how we
          keep makers paid fairly and keep the catalog small enough to mean
          something.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 lg:px-10 pb-16 w-full">
        <ol className="border-t border-border">
          {steps.map((s) => (
            <li key={s.n} className="grid grid-cols-[auto_1fr] gap-8 py-10 border-b border-border">
              <span className="font-display text-3xl text-primary tabular-nums">{s.n}</span>
              <div>
                <h2 className="font-display text-2xl">{s.title}</h2>
                <p className="mt-2 text-muted-foreground max-w-xl">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="max-w-4xl mx-auto px-6 lg:px-10 pb-24 w-full text-center">
        <Link
          to="/collections"
          className="inline-flex items-center h-12 px-8 rounded-full bg-primary text-primary-foreground text-sm hover:bg-primary/90"
        >
          Start with a collection
        </Link>
      </section>

      <SiteFooter />
    </div>
  );
}
