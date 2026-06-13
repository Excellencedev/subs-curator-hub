import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductGrid } from "@/components/ProductGrid";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — Satoya & Co." },
      { name: "description", content: "Browse the full subscription mall by collection: pantry, cellar, garden and atelier." },
      { property: "og:title", content: "Collections — Satoya & Co." },
      { property: "og:description", content: "Browse the subscription mall by collection." },
    ],
  }),
  component: CollectionsPage,
});

const filters = [
  { label: "All", value: "" },
  { label: "Pantry", value: "tag:pantry" },
  { label: "Cellar", value: "tag:cellar" },
  { label: "Garden", value: "tag:garden" },
  { label: "Atelier", value: "tag:atelier" },
];

function CollectionsPage() {
  const [active, setActive] = useState("");

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10 w-full">
        <p className="eyebrow">The shelves</p>
        <h1 className="font-display text-5xl sm:text-6xl mt-3">Collections.</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Each collection is a group of products managed together — making it
          easy to add new makers, swap seasonal items, and keep the shelf alive.
        </p>

        <div className="mt-10 flex flex-wrap gap-2 border-b border-border pb-6">
          {filters.map((f) => (
            <button
              key={f.label}
              onClick={() => setActive(f.value)}
              className={`px-4 h-9 rounded-full text-sm border transition-colors ${
                active === f.value
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background border-border hover:border-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-20 w-full">
        <ProductGrid first={24} query={active || undefined} />
      </section>

      <SiteFooter />
    </div>
  );
}
