import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/root")({
  head: () => ({
    meta: [
      { title: "Root — Satoya & Co." },
      { name: "description", content: "The root of Satoya & Co. — your starting point for curated local subscriptions." },
      { property: "og:title", content: "Root — Satoya & Co." },
      { property: "og:description", content: "The root of Satoya & Co. — your starting point for curated local subscriptions." },
    ],
  }),
  component: RootPage,
});

function RootPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <section className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-lg text-center">
          <p className="eyebrow">Welcome</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl leading-[0.95]">
            You have reached the <em className="text-primary not-italic font-display italic">root.</em>
          </h1>
          <p className="mt-5 text-base text-muted-foreground leading-relaxed">
            This is the root page of Satoya & Co. — a quiet place to begin your journey through our members-only subscription mall.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground text-sm hover:bg-primary/90 transition-colors"
            >
              Go to homepage <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center h-12 px-6 rounded-full border border-border text-sm hover:bg-secondary"
            >
              Browse collections
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
