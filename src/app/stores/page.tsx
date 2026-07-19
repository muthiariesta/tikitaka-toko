"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SearchBar } from "@/components/home/SearchBar";
import { StoreCard } from "@/components/home/StoreCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/StateFeedback";
import { getStores } from "@/services/home-api";
import type { Store } from "@/types/api";

type SortOption = "rating" | "products" | "az";

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("rating");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");

      try {
        const data = await getStores();
        setStores(data);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unable to load stores.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const filteredStores = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let result = [...stores];

    if (query) {
      result = result.filter((store) => {
        return (
          store.name.toLowerCase().includes(query) ||
          (store.city ?? "").toLowerCase().includes(query) ||
          (store.description ?? "").toLowerCase().includes(query)
        );
      });
    }

    switch (sortBy) {
      case "products":
        result.sort((a, b) => (b.productCount ?? 0) - (a.productCount ?? 0));
        break;
      case "az":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating":
      default:
        result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
    }

    return result;
  }, [stores, searchQuery, sortBy]);

  const handleRetry = () => {
    setError("");
    setLoading(true);

    getStores()
      .then((data) => {
        setStores(data);
      })
      .catch((loadError) => {
        setError(loadError instanceof Error ? loadError.message : "Unable to load stores.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="container-shell space-y-8 py-10 md:py-12">
      <div className="space-y-3">
        <h1 className="font-display text-4xl font-semibold text-primary md:text-5xl">All Stores</h1>
        <p className="max-w-2xl text-sm leading-6 text-dark/75 md:text-base">
          Explore stores across Indonesia by name or location and find the right place to shop.
        </p>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full lg:max-w-md">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search store name or location"
          />
        </div>

        <label className="flex items-center gap-3 text-sm text-dark/75 lg:justify-end">
          <span className="font-medium">Sort by</span>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="appearance-none rounded-pill border border-primary/15 bg-white px-4 py-2.5 pr-10 text-sm text-dark outline-none"
            >
              <option value="rating">Highest Rating</option>
              <option value="products">Most Products</option>
              <option value="az">A–Z</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-primary" size={16} />
          </div>
        </label>
      </div>

      {loading ? (
        <LoadingState label="Loading stores..." />
      ) : error ? (
        <div className="space-y-4">
          <ErrorState message={error} />
          <button
            type="button"
            onClick={handleRetry}
            className="rounded-pill bg-primary px-5 py-3 text-sm font-semibold text-white shadow-soft transition-opacity hover:opacity-90"
          >
            Retry
          </button>
        </div>
      ) : filteredStores.length === 0 ? (
        <EmptyState title="No stores found." description="Try another keyword to search for stores by name or city." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {filteredStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      )}
    </div>
  );
}
