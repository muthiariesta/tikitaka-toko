import Link from "next/link";
import type { Product } from "@/types/api";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="block rounded-card border border-primary/10 bg-background p-4 shadow-soft transition-transform hover:-translate-y-0.5">
      <div className="overflow-hidden rounded-card bg-white">
        <img src={product.imageUrl || "https://placehold.co/600x400/0C6038/ffffff?text=Tikitaka"} alt={product.name} className="h-44 w-full object-cover" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {product.discountPercentage && product.discountPercentage > 0 ? (
          <span className="rounded-pill bg-danger/10 px-3 py-1 text-xs font-semibold text-danger">{product.discountPercentage}% Off</span>
        ) : null}
        {product.isNewArrival ? (
          <span className="rounded-pill bg-secondary/20 px-3 py-1 text-xs font-semibold text-primary">New Arrival</span>
        ) : null}
        {product.store?.isOfficial ? (
          <span className="rounded-pill bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Official Store</span>
        ) : null}
      </div>

      <p className="mt-4 font-display text-xl font-semibold text-primary">{product.name}</p>
      <p className="mt-2 text-sm text-dark/70">{product.brand?.name || "Brand unavailable"}</p>
      <p className="mt-2 text-sm text-dark/70">{product.description || "Detail produk tersedia untuk pelanggan."}</p>
      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold text-primary">Rp {product.price.toLocaleString("id-ID")}</span>
        <span className="text-dark/70">⭐ {product.rating ?? 0}</span>
      </div>
      <p className="mt-2 text-sm text-dark/70">{product.store?.name || "Toko tidak tersedia"}</p>
    </Link>
  );
}
