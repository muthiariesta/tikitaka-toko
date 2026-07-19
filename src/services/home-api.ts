import type { Category, MarketplaceStats, Product, ProductDetail, Store } from "@/types/api";
import { apiFetch } from "@/lib/api";

function normalizeArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];

  if (payload && typeof payload === "object") {
    const cast = payload as {
      data?: unknown;
      products?: unknown;
      stores?: unknown;
      categories?: unknown;
      items?: unknown;
    };

    if (Array.isArray(cast.data)) return cast.data as T[];
    if (Array.isArray(cast.products)) return cast.products as T[];
    if (Array.isArray(cast.stores)) return cast.stores as T[];
    if (Array.isArray(cast.categories)) return cast.categories as T[];
    if (Array.isArray(cast.items)) return cast.items as T[];
  }

  return [];
}

export async function getStats(): Promise<MarketplaceStats> {
  const payload = await apiFetch<{ data: MarketplaceStats }>("/stats");
  return payload.data;
}

export async function getCategories(): Promise<Category[]> {
  const payload = await apiFetch<unknown>("/categories");
  return normalizeArray<Category>(payload);
}

export async function getProducts(): Promise<Product[]> {
  const payload = await apiFetch<unknown>("/products");
  return normalizeArray<Product>(payload);
}

export async function getProductById(id: string): Promise<ProductDetail> {
  const payload = await apiFetch<{ data: ProductDetail }>(`/products/${id}`);
  return payload.data;
}

export async function getStores(): Promise<Store[]> {
  const payload = await apiFetch<unknown>("/stores");
  return normalizeArray<Store>(payload);
}
