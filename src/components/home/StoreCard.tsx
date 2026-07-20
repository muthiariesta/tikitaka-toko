import { Store } from "lucide-react";
import type { Store as StoreType } from "@/types/api";

type StoreCardProps = {
  store: StoreType;
};

export function StoreCard({ store }: StoreCardProps) {
  return (
    <article className="rounded-card border border-primary/10 bg-[#f8f9f2] p-4 shadow-soft transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-elevated">
      <div className="flex items-center gap-3">
        {store.logoUrl ? (
          <img
            src={store.logoUrl}
            alt={store.name}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary object-cover text-white"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Store size={18} />
          </div>
        )}
        <div>
          <p className="font-display text-xl font-semibold text-primary">{store.name}</p>
          <p className="text-sm text-dark/70">{store.city || "City unavailable"}</p>
        </div>
      </div>

      {store.isOfficial ? (
        <span className="mt-4 inline-flex rounded-pill bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Official Store</span>
      ) : null}

      <p className="mt-4 text-sm text-dark/75">{store.description || "Store description not available."}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="font-semibold text-primary">⭐ {store.rating ?? 0}</span>
        <span className="text-dark/70">{store.productCount ?? 0} products</span>
      </div>
      <p className="mt-2 text-xs text-dark/60">{store.status || "Active"}</p>
    </article>
  );
}
