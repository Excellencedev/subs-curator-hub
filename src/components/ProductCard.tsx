import { Link } from "@tanstack/react-router";
import { Loader2, Plus } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import type { ShopifyProduct } from "@/lib/shopify";

export function ProductCard({ product }: { product: ShopifyProduct }) {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const variant = product.node.variants.edges[0]?.node;
  const image = product.node.images.edges[0]?.node;
  const price = product.node.priceRange.minVariantPrice;

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
  };

  return (
    <Link
      to="/product/$handle"
      params={{ handle: product.node.handle }}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary rounded-md">
        {image ? (
          <img
            src={image.url}
            alt={image.altText ?? product.node.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full grid place-items-center text-muted-foreground text-sm">
            No image
          </div>
        )}
        <button
          onClick={handleAdd}
          disabled={!variant || isLoading}
          aria-label="Add to basket"
          className="absolute bottom-3 right-3 h-10 w-10 rounded-full bg-background text-foreground shadow-sm grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary hover:text-primary-foreground"
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          {product.node.productType && (
            <p className="eyebrow text-[0.65rem]">{product.node.productType}</p>
          )}
          <h3 className="font-display text-lg leading-snug mt-0.5">{product.node.title}</h3>
        </div>
        <p className="font-display text-base tabular-nums whitespace-nowrap">
          {parseFloat(price.amount).toFixed(2)}
          <span className="text-xs text-muted-foreground ml-1">{price.currencyCode}</span>
        </p>
      </div>
    </Link>
  );
}
