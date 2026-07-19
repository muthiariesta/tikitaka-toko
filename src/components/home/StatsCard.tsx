type StatsCardProps = {
  label: string;
  value: number;
};

export function StatsCard({ label, value }: StatsCardProps) {
  return (
    <div className="rounded-card border border-primary/10 bg-white p-4 shadow-soft">
      <p className="text-sm font-medium text-dark/70">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold text-primary">{value}</p>
    </div>
  );
}
