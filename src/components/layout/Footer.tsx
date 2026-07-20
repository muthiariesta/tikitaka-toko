import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-[#f1f5e3]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:grid-cols-3 md:px-6 lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold text-primary">Tikitaka Toko</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-dark/70">
            A modern marketplace experience built for clean discovery, premium products, and smooth shopping.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-primary">Navigation</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-dark/75">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/stores">Stores</Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-primary">Contact</p>
          <div className="mt-4 space-y-3 text-sm text-dark/75">
            <p>support@tikitaka-toko.com</p>
            <p>+62 812 3456 7890</p>
            <p>Jakarta, Indonesia</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
