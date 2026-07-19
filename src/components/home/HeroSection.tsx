import Link from "next/link";

export function HeroSection() {
  return (
    <section className="container-shell pt-14 md:pt-16 lg:pt-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mt-5 font-display text-5xl font-semibold leading-tight text-primary md:text-6xl lg:text-7xl">
          Discover Premium Products for Everyday Living
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-dark/75 md:text-lg">
          Discover thoughtfully curated essentials with a refined marketplace experience built for modern daily living.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/products"
            className="rounded-pill bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
