import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, Loader2, ShoppingBag } from "lucide-react";
import { PRODUCT_BY_HANDLE_QUERY, storefrontApiRequest } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/product/$handle")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.handle} — Satoya & Co.` },
      { name: "description", content: `View ${params.handle} in the Satoya & Co. subscription mall.` },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { handle } = useParams({ from: "/product/$handle" });
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const [variantIdx, setVariantIdx] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);

  const { data, isLoading: loading, error } = useQuery({
    queryKey: ["product", handle],
    queryFn: async () => {
      const res = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
      return res?.data?.product;
    },
  });

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteNav />
        <div className="flex-1 grid place-items-center text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteNav />
        <div className="flex-1 grid place-items-center text-center p-10">
          <div>
            <h1 className="font-display text-3xl">Product not found</h1>
            <Link to="/collections" className="mt-4 inline-block text-primary text-sm">
              Back to collections
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const variants = data.variants.edges.map((e: { node: unknown }) => e.node) as Array<{
    id: string;
    title: string;
    price: { amount: string; currencyCode: string };
    availableForSale: boolean;
    selectedOptions: Array<{ name: string; value: string }>;
  }>;
  const images = data.images.edges.map((e: { node: { url: string; altText: string | null } }) => e.node);
  const variant = variants[variantIdx];
  const showImg = images[imgIdx] ?? images[0];

  const handleAdd = async () => {
    if (!variant) return;
    await addItem({
      product: { node: data } as Parameters<typeof addItem>[0]["product"],
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 w-full">
        <Link to="/collections" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All collections
        </Link>
      </div>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid lg:grid-cols-2 gap-12 w-full">
        <div>
          <div className="aspect-square bg-secondary rounded-md overflow-hidden">
            {showImg ? (
              <img src={showImg.url} alt={showImg.altText ?? data.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full grid place-items-center text-muted-foreground">No image</div>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-2">
              {images.map((img: { url: string; altText: string | null }, i: number) => (
                <button
                  key={img.url}
                  onClick={() => setImgIdx(i)}
                  className={`aspect-square overflow-hidden rounded ${i === imgIdx ? "ring-2 ring-primary" : "opacity-70 hover:opacity-100"}`}
                >
                  <img src={img.url} alt={img.altText ?? ""} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          {data.productType && <p className="eyebrow">{data.productType}</p>}
          <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">{data.title}</h1>
          <p className="mt-4 font-display text-2xl tabular-nums">
            {parseFloat(variant?.price.amount ?? "0").toFixed(2)}{" "}
            <span className="text-base text-muted-foreground">{variant?.price.currencyCode}</span>
          </p>
          {data.description && (
            <p className="mt-6 text-muted-foreground leading-relaxed whitespace-pre-line">{data.description}</p>
          )}

          {variants.length > 1 && (
            <div className="mt-8">
              <p className="eyebrow mb-3">Options</p>
              <div className="flex flex-wrap gap-2">
                {variants.map((v, i) => (
                  <button
                    key={v.id}
                    onClick={() => setVariantIdx(i)}
                    disabled={!v.availableForSale}
                    className={`px-4 h-10 rounded-full border text-sm transition-colors ${
                      i === variantIdx
                        ? "bg-foreground text-background border-foreground"
                        : "bg-background border-border hover:border-foreground"
                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                  >
                    {v.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleAdd}
            disabled={!variant?.availableForSale || isLoading}
            className="mt-10 inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-primary text-primary-foreground text-sm hover:bg-primary/90 disabled:opacity-50 w-full sm:w-auto"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                {variant?.availableForSale ? "Add to basket" : "Sold out"}
              </>
            )}
          </button>

          <p className="mt-6 text-xs text-muted-foreground">
            Members-only pricing. Subscriptions configurable at checkout.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
