import { Search } from "lucide-react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative w-full md:max-w-md">
      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={18} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search products"
        className="w-full rounded-pill border border-primary/15 bg-background py-3 pl-11 pr-4 text-sm text-dark outline-none transition focus:border-primary"
      />
    </div>
  );
}
