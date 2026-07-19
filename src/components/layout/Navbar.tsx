import Link from "next/link";
import { Menu, Store } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Stores", href: "/stores" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary/15 bg-[#dfe8c8] backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-soft">
            <Store size={18} />
          </div>
          <div>
            <p className="font-display text-xl font-semibold text-primary">Tikitaka Toko</p>
            <p className="text-xs text-dark/70">Modern marketplace</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-dark transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 bg-white text-primary md:hidden"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
      </div>
    </header>
  );
}
