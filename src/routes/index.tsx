import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Package, Repeat } from "lucide-react";
import heroImg from "@/assets/hero-box.jpg";
import craftImg from "@/assets/craft.jpg";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductGrid } from "@/components/ProductGrid";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Satoya & Co. — Members-only local subscription mall" },
      { name: "description", content: "Curated regional subscription boxes from local makers and growers. Members-only, shipped on your cadence." },
      { property: "og:title", content: "Satoya & Co. — Local subscription mall" },
      { property: "og:description", content: "Curated regional subscription boxes from local makers and growers." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200" },
    ],
  }),
  component: Index,
});

const collections = [
  { name: "Pantry", note: "Sauces, koji, grains", query: "tag:pantry" },
  { name: "Cellar", note: "Sake, wine, vinegars", query: "tag:cellar" },
  { name: "Garden", note: "Seasonal produce", query: "tag:garden" },
  { name: "Atelier", note: "Crafts & vessels", query: "tag:atelier" },
];

function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />

      {/* HERO */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">Members-only · Est. 2026</p>
            <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95]">
              The local mall,
              <br />
              <em className="text-primary not-italic font-display italic">delivered slowly.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base text-muted-foreground leading-relaxed">
              A members-only subscription mall for regional makers. We curate by
              collection — pantry, cellar, garden, atelier — and ship on the
              cadence you choose. No flash sales. No filler.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground text-sm hover:bg-primary/90 transition-colors"
              >
                Browse collections <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center h-12 px-6 rounded-full border border-border text-sm hover:bg-secondary"
              >
                How memberships work
              </Link>
            </div>
            <dl className="mt-12 grid grid-cols-3 max-w-md gap-6 text-sm">
              <div><dt className="eyebrow">Makers</dt><dd className="font-display text-2xl mt-1">42</dd></div>
              <div><dt className="eyebrow">Regions</dt><dd className="font-display text-2xl mt-1">9</dd></div>
              <div><dt className="eyebrow">Cadences</dt><dd className="font-display text-2xl mt-1">3</dd></div>
            </dl>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md grain">
              <img
                src={heroImg}
                alt="A curated local subscription box of regional foods"
                width={1600}
                height={1200}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground italic">
              Vol. 03 — Late autumn pantry, from the Setouchi region.
            </p>
          </div>
        </div>
      </section>

      {/* COLLECTIONS RAIL */}
      <section className="border-y border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="eyebrow">Browse by collection</p>
              <h2 className="font-display text-3xl sm:text-4xl mt-2">Managed by group.</h2>
            </div>
            <Link to="/collections" className="text-sm hover:text-primary inline-flex items-center gap-1">
              All collections <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-md overflow-hidden">
            {collections.map((c, i) => (
              <Link
                key={c.name}
                to="/collections"
                className="bg-background p-6 sm:p-8 group hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <span className="eyebrow">No. 0{i + 1}</span>
                <h3 className="font-display text-3xl sm:text-4xl mt-2">{c.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground group-hover:text-primary-foreground/70">{c.note}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="eyebrow">This month's shelf</p>
            <h2 className="font-display text-3xl sm:text-4xl mt-2">Newly stocked.</h2>
          </div>
        </div>
        <ProductGrid first={9} />
      </section>

      {/* CRAFT BAND */}
      <section className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[5/6] overflow-hidden rounded-md">
            <img src={craftImg} alt="Hands wrapping a parcel" width={1200} height={1400} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="eyebrow text-primary-foreground/70">Why members</p>
            <h2 className="font-display text-4xl sm:text-5xl mt-3 leading-tight">
              Small team. Considered shelf. Honest cadence.
            </h2>
            <div className="mt-8 space-y-6">
              {[
                { icon: Leaf, title: "Locally sourced", body: "Every product is verified at origin by the studio." },
                { icon: Package, title: "Curated by collection", body: "Browse by pantry, cellar, garden or atelier — managed as groups." },
                { icon: Repeat, title: "Your cadence", body: "Monthly, bi-monthly or seasonal. Pause anytime." },
              ].map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary-foreground/15 grid place-items-center flex-shrink-0">
                    <f.icon className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg">{f.title}</h3>
                    <p className="text-sm text-primary-foreground/80 mt-1">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/how-it-works"
              className="mt-10 inline-flex items-center gap-2 h-12 px-6 rounded-full bg-primary-foreground text-primary text-sm hover:bg-primary-foreground/90 transition-colors"
            >
              Read the membership notes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
