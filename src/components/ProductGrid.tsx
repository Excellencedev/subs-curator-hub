import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { PRODUCTS_QUERY, storefrontApiRequest, type ShopifyProduct } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ query, first = 12 }: { query?: string; first?: number }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products", query ?? "", first],
    queryFn: async () => {
      const res = await storefrontApiRequest(PRODUCTS_QUERY, { first, query: query ?? null });
      return (res?.data?.products?.edges ?? []) as ShopifyProduct[];
    },
  });

  if (isLoading) {
    return (
      <div className="py-24 flex items-center justify-center text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <p className="py-24 text-center text-sm text-destructive">Failed to load products.</p>;
  }

  if (!data || data.length === 0) {
    return (
      <div className="py-24 text-center border border-dashed border-border rounded-md">
        <p className="font-display text-2xl">No products found</p>
        <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
          The shelves are still being stocked. Tell the studio what your first
          subscription product is, and we'll add it for you.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
      {data.map((p) => (
        <ProductCard key={p.node.id} product={p} />
      ))}
    </div>
  );
}
