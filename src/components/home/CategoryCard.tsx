type CategoryCardProps = {
  title: string;
  description?: string;
  active?: boolean;
  onClick?: () => void;
};

export function CategoryCard({ title, description, active = false, onClick }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-pill border px-4 py-2 text-sm font-semibold transition-all ${
        active
          ? "border-primary bg-primary text-white"
          : "border-primary/15 bg-white text-dark/85 hover:border-primary/40 hover:text-primary"
      }`}
    >
      <span>{title}</span>
    </button>
  );
}
