"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/home/ProductCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/StateFeedback";
import { getProductById, getProducts } from "@/services/home-api";
import type { Product, ProductDetail } from "@/types/api";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const productId = params.id;
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!productId) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const [detailResult, productsResult] = await Promise.all([getProductById(productId), getProducts()]);

        if (!isMounted) {
          return;
        }

        setProduct(detailResult);
        setRelatedProducts(
          productsResult
            .filter((item) => item.categoryId === detailResult.categoryId && item.id !== detailResult.id)
            .slice(0, 4),
        );
      } catch (loadError) {
        if (isMounted) {
          setError(loadError instanceof Error ? loadError.message : "Unable to load product details.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [productId]);

  const discountedPrice = useMemo(() => {
    if (!product || !product.discountPercentage) {
      return product?.price ?? 0;
    }

    const discount = product.price * (product.discountPercentage / 100);
    return Math.max(product.price - discount, 0);
  }, [product]);

  if (loading) {
    return (
      <div className="container-shell py-10">
        <LoadingState label="Loading product details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-shell py-10">
        <ErrorState message={error} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-shell py-10">
        <EmptyState title="Product not found" description="The requested product could not be found." />
      </div>
    );
  }

  return (
    <div className="container-shell space-y-10 py-10 md:py-12">
      <nav className="flex flex-wrap items-center gap-2 text-sm text-dark/70">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary">
          Products
        </Link>
        <span>/</span>
        <span className="text-primary">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="overflow-hidden rounded-card border border-primary/10 bg-white p-4 shadow-soft">
          <img src={product.imageUrl || "https://placehold.co/900x900/0C6038/ffffff?text=Tikitaka"} alt={product.name} className="h-full min-h-90 w-full rounded-card object-cover" />
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm font-semibold text-primary">{product.brand?.name || "Brand"}</p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-primary">{product.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-dark/75">
              <span>⭐ {product.rating ?? 0}</span>
              <span>•</span>
              <span>{product.category?.name || "Category"}</span>
              <span>•</span>
              <span>{product.stock} in stock</span>
            </div>
          </div>

          <div className="rounded-card border border-primary/10 bg-white p-4 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                {product.store?.name?.charAt(0) || "S"}
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-primary">{product.store?.name || "Store"}</p>
                <p className="text-sm text-dark/70">{product.store?.city || "City unavailable"}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="font-semibold text-primary">Official Store</span>
              <span className="text-dark/70">⭐ {product.store?.rating ?? 0}</span>
            </div>
          </div>

          <div className="rounded-card border border-primary/10 bg-background p-4 shadow-soft">
            <div className="flex items-center gap-3 text-sm">
              <span className="rounded-pill bg-danger/10 px-3 py-1 font-semibold text-danger">{product.discountPercentage ?? 0}% Off</span>
              <span className="rounded-pill bg-secondary/20 px-3 py-1 font-semibold text-primary">{product.condition || "New"}</span>
            </div>
            <p className="mt-4 font-display text-4xl font-semibold text-primary">Rp {discountedPrice.toLocaleString("id-ID")}</p>
          </div>

          <div className="rounded-card border border-primary/10 bg-white p-4 shadow-soft">
            <h2 className="font-display text-2xl font-semibold text-primary">Description</h2>
            <p className="mt-3 text-sm leading-7 text-dark/75">{product.description || "No description available."}</p>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-semibold text-primary">Customer Reviews</h2>
        {product.reviews && product.reviews.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {product.reviews.map((review) => (
              <article key={review.id} className="rounded-card border border-primary/10 bg-white p-4 shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-primary">{review.reviewer}</p>
                  <span className="text-sm text-dark/70">⭐ {review.rating}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-dark/75">{review.comment}</p>
                <p className="mt-3 text-xs text-dark/60">{review.createdAt ? new Date(review.createdAt).toLocaleDateString("en-US") : "Unknown date"}</p>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState title="No reviews yet" description="This product has not received customer feedback yet." />
        )}
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-semibold text-primary">Related Products</h2>
        {relatedProducts.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        ) : (
          <EmptyState title="No related products" description="There are no similar products available in this category right now." />
        )}
      </section>
    </div>
  );
}
