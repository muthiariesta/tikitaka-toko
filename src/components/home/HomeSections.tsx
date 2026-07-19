"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CategoryCard } from "@/components/home/CategoryCard";
import { ProductCard } from "@/components/home/ProductCard";
import { SectionHeader } from "@/components/home/SectionHeader";
import { StatsCard } from "@/components/home/StatsCard";
import { StoreCard } from "@/components/home/StoreCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/StateFeedback";
import { useHomePageData } from "@/hooks/useHomePageData";

export function HomeSections() {
  const {
    stats,
    categories,
    products,
    stores,
    selectedCategory,
    setSelectedCategory,
    loading,
    error,
  } = useHomePageData();

  const statsCards = [
    { label: "Products", value: stats?.totalProducts ?? 0 },
    { label: "Stores", value: stats?.totalStores ?? 0 },
    { label: "Categories", value: stats?.totalCategories ?? 0 },
    { label: "Brands", value: stats?.totalBrands ?? 0 },
  ];

  const marqueeCategories = categories.length > 0 ? [...categories, ...categories] : [];

  return (
    <div className="container-shell space-y-20 pb-16 md:space-y-24">
      <section className="pt-6 md:pt-8">
        {loading.stats ? (
          <LoadingState label="Loading marketplace summary..." />
        ) : error.stats ? (
          <ErrorState message={error.stats} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statsCards.map((item) => (
              <StatsCard key={item.label} label={item.label} value={item.value} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <SectionHeader title="Shop by Category" description="Browse products across categories." />
        {loading.categories ? (
          <LoadingState label="Loading categories..." />
        ) : error.categories ? (
          <ErrorState message={error.categories} />
        ) : categories.length > 0 ? (
          <div className="overflow-hidden rounded-pill border border-primary/10 bg-white/70 py-2">
            <div className="marquee-track flex min-w-max items-center gap-3 px-2">
              {marqueeCategories.map((category, index) => (
                <CategoryCard
                  key={`${category.id}-${index}`}
                  title={category.name}
                  active={selectedCategory === category.id}
                  onClick={() =>
                    setSelectedCategory((current) => (current === category.id ? null : String(category.id)))
                  }
                />
              ))}
            </div>
          </div>
        ) : (
          <EmptyState title="No categories available" description="No category data is available at the moment." />
        )}
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SectionHeader title="New Arrivals" description="Discover our latest products." />
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-pill border border-primary/15 bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            <span>View All</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {loading.products ? (
          <LoadingState label="Loading new arrivals..." />
        ) : error.products ? (
          <ErrorState message={error.products} />
        ) : products.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState title="No new arrivals found" description="There are no new arrival products matching the current selection." />
        )}
      </section>

      <section className="space-y-4">
        <SectionHeader title="Official Stores" description="Shop from trusted official stores." />
        {loading.stores ? (
          <LoadingState label="Loading official stores..." />
        ) : error.stores ? (
          <ErrorState message={error.stores} />
        ) : stores.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {stores.map((store) => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        ) : (
          <EmptyState title="No official stores available" description="There are no official stores available right now." />
        )}
      </section>
    </div>
  );
}
