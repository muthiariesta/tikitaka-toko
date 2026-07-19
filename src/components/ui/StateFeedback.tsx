export function LoadingState({ label }: { label: string }) {
  return (
    <div className="rounded-card border border-primary/10 bg-white p-6 shadow-soft">
      <p className="text-sm text-dark/65">{label}</p>
      <div className="mt-4 h-4 w-32 animate-pulse rounded-full bg-primary/10" />
      <div className="mt-3 h-4 w-48 animate-pulse rounded-full bg-primary/10" />
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-card border border-dashed border-primary/20 bg-white p-8 text-center shadow-soft">
      <h3 className="font-display text-2xl font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-sm text-dark/70">{description}</p>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-card border border-danger/20 bg-danger/5 p-6 text-sm text-danger">{message}</div>
  );
}
