import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="h-7 w-7 rounded-full bg-primary text-primary-foreground grid place-items-center font-display text-sm">
              里
            </span>
            <span className="font-display text-lg">Satoya &amp; Co.</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
            A members-only subscription mall delivering carefully curated regional goods —
            harvested, made and packed in their place of origin.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">Shop</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/collections" className="hover:text-primary">All collections</Link></li>
            <li><Link to="/how-it-works" className="hover:text-primary">How it works</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Studio</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/journal" className="hover:text-primary">Journal</Link></li>
            <li><a href="mailto:hello@satoya.example" className="hover:text-primary">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Satoya &amp; Co. — All goods, locally sourced.</p>
          <p>Members-only subscription mall</p>
        </div>
      </div>
    </footer>
  );
}
