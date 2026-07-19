"use client";

import { useEffect, useMemo, useState } from "react";
import { getCategories, getProducts, getStats, getStores } from "@/services/home-api";
import type { Category, MarketplaceStats, Product, Store } from "@/types/api";

export function useHomePageData() {
  const [stats, setStats] = useState<MarketplaceStats | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState({
    stats: true,
    categories: true,
    products: true,
    stores: true,
  });
  const [error, setError] = useState({
    stats: "",
    categories: "",
    products: "",
    stores: "",
  });

  useEffect(() => {
    async function load() {
      const [statsResult, categoriesResult, productsResult, storesResult] = await Promise.allSettled([
        getStats(),
        getCategories(),
        getProducts(),
        getStores(),
      ]);

      if (statsResult.status === "fulfilled") {
        setStats(statsResult.value);
      } else {
        setError((current) => ({ ...current, stats: statsResult.reason?.message || "Unable to load stats" }));
      }
      setLoading((current) => ({ ...current, stats: false }));

      if (categoriesResult.status === "fulfilled") {
        setCategories(categoriesResult.value);
      } else {
        setError((current) => ({ ...current, categories: categoriesResult.reason?.message || "Unable to load categories" }));
      }
      setLoading((current) => ({ ...current, categories: false }));

      if (productsResult.status === "fulfilled") {
        setProducts(productsResult.value);
      } else {
        setError((current) => ({ ...current, products: productsResult.reason?.message || "Unable to load products" }));
      }
      setLoading((current) => ({ ...current, products: false }));

      if (storesResult.status === "fulfilled") {
        setStores(storesResult.value);
      } else {
        setError((current) => ({ ...current, stores: storesResult.reason?.message || "Unable to load stores" }));
      }
      setLoading((current) => ({ ...current, stores: false }));
    }

    load();
  }, []);

  const newArrivals = useMemo(() => {
    return products.filter((product) => product.isNewArrival);
  }, [products]);

  const filteredNewArrivals = useMemo(() => {
    const result = selectedCategory
      ? newArrivals.filter((product) => product.categoryId === selectedCategory)
      : newArrivals;

    return result.slice(0, 8);
  }, [newArrivals, selectedCategory]);

  const officialStores = useMemo(() => {
    return stores.filter((store) => store.isOfficial);
  }, [stores]);

  return {
    stats,
    categories,
    products: filteredNewArrivals,
    stores: officialStores,
    selectedCategory,
    setSelectedCategory,
    loading,
    error,
  };
}
