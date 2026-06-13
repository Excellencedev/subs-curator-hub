import { Link } from "@tanstack/react-router";
import { CartDrawer } from "./CartDrawer";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="h-7 w-7 rounded-full bg-primary text-primary-foreground grid place-items-center font-display text-sm">
            里
          </span>
          <span className="font-display text-lg tracking-tight">Satoya &amp; Co.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-9 text-sm">
          <Link to="/collections" className="hover:text-primary transition-colors">
            Collections
          </Link>
          <Link to="/how-it-works" className="hover:text-primary transition-colors">
            How it works
          </Link>
          <Link to="/journal" className="hover:text-primary transition-colors">
            Journal
          </Link>
        </nav>

        <div className="flex items-center gap-1">
          <CartDrawer />
        </div>
      </div>
    </header>
  );
}
