import type { Store } from "@/types/api";

type StoreCardProps = {
  store: Store;
};

export function StoreCard({ store }: StoreCardProps) {
  return (
    <article className="rounded-card border border-primary/10 bg-background p-4 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
          <span className="text-lg font-semibold">{store.name.charAt(0)}</span>
        </div>
        <div>
          <p className="font-display text-xl font-semibold text-primary">{store.name}</p>
          <p className="text-sm text-dark/70">{store.city || "Kota tidak tersedia"}</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-dark/75">{store.description || "Deskripsi toko belum tersedia."}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="font-semibold text-primary">⭐ {store.rating ?? 0}</span>
        <span className="text-dark/70">{store.productCount ?? 0} products</span>
      </div>
    </article>
  );
}
