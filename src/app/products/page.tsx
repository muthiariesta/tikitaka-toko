"use client";

import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CategoryCard } from "@/components/home/CategoryCard";
import { ProductCard } from "@/components/home/ProductCard";
import { SearchBar } from "@/components/home/SearchBar";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/StateFeedback";
import { getCategories, getProducts } from "@/services/home-api";
import type { Category, Product } from "@/types/api";

type SortOption = "lowest" | "highest" | "rating" | "newest";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");

      const [productsResult, categoriesResult] = await Promise.allSettled([getProducts(), getCategories()]);

      if (productsResult.status === "fulfilled") {
        setProducts(productsResult.value);
      } else {
        setError(productsResult.reason?.message || "Unable to load products.");
      }

      if (categoriesResult.status === "fulfilled") {
        setCategories(categoriesResult.value);
      } else {
        setError((current) => current || categoriesResult.reason?.message || "Unable to load categories.");
      }

      setLoading(false);
    }

    load();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter((product) => String(product.categoryId) === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((product) => product.name.toLowerCase().includes(query));
    }

    switch (sortBy) {
      case "lowest":
        result.sort((a, b) => a.price - b.price);
        break;
      case "highest":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      case "newest":
      default:
        result.sort((a, b) => {
          const first = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const second = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return second - first;
        });
        break;
    }

    return result;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  useEffect(() => {
    setVisibleCount(8);
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="container-shell space-y-8 py-10 md:py-12">
      <div className="space-y-3">
        <h1 className="font-display text-4xl font-semibold text-primary md:text-5xl">All Products</h1>
        <p className="max-w-2xl text-sm leading-6 text-dark/75 md:text-base">
          Explore a curated collection of premium products from trusted stores and official brands.
        </p>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full lg:max-w-md">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <label className="flex items-center gap-3 text-sm text-dark/75 lg:justify-end">
          <span className="font-medium">Sort by</span>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="appearance-none rounded-pill border border-primary/15 bg-white px-4 py-2.5 pr-10 text-sm text-dark outline-none"
            >
              <option value="newest">Newest</option>
              <option value="lowest">Lowest Price</option>
              <option value="highest">Highest Price</option>
              <option value="rating">Highest Rating</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-primary" size={16} />
          </div>
        </label>
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className={`inline-flex items-center gap-2 rounded-pill border px-4 py-2.5 text-sm font-semibold transition-all ${
              selectedCategory === null
                ? "border-primary bg-primary text-white"
                : "border-primary/15 bg-white text-dark/85 hover:border-primary/40"
            }`}
          >
            <SlidersHorizontal size={16} />
            <span>All Categories</span>
          </button>

          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.name}
              active={selectedCategory === String(category.id)}
              onClick={() => setSelectedCategory((current) => (current === String(category.id) ? null : String(category.id)))}
            />
          ))}
        </div>
      </section>

      {loading ? (
        <LoadingState label="Loading products catalog..." />
      ) : error ? (
        <ErrorState message={error} />
      ) : filteredProducts.length === 0 ? (
        <EmptyState title="No products found" description="Try a different category or search term to discover more products." />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {visibleCount < filteredProducts.length ? (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((current) => current + 8)}
                className="rounded-pill bg-primary px-5 py-3 text-sm font-semibold text-white shadow-soft transition-opacity hover:opacity-90"
              >
                Load More
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
