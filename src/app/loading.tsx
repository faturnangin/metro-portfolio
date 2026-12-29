export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[var(--bg)] text-[var(--ink)]">
      <div className="text-xl font-light tracking-tight">faturnangin</div>
      <div className="metro-progress-dots" role="status" aria-label="Loading">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
