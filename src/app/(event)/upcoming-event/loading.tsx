export default function Loading() {
  return (
    <div className="home-theme mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      {/* Split hero skeleton */}
      <div className="grid overflow-hidden rounded-[2rem] bg-forest-deep lg:grid-cols-2">
        <div className="space-y-4 px-6 py-12 sm:px-10 lg:py-16">
          <div className="h-7 w-40 animate-pulse rounded-full bg-cream/15" />
          <div className="h-14 w-4/5 animate-pulse rounded-2xl bg-cream/15" />
          <div className="h-5 w-3/5 animate-pulse rounded-xl bg-cream/10" />
          <div className="h-6 w-2/3 animate-pulse rounded-xl bg-gold/20" />
        </div>
        <div className="min-h-72 animate-pulse bg-moss/20 lg:min-h-full" />
      </div>

      {/* Search bar skeleton */}
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-12 animate-pulse rounded-full bg-ink/10" />
        ))}
      </div>

      {/* Category tiles skeleton */}
      <div className="mt-12 space-y-3">
        <div className="h-9 w-64 animate-pulse rounded-2xl bg-ink/10" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-[1.25rem] bg-ink/10"
            />
          ))}
        </div>
      </div>

      {/* Cards skeleton */}
      <div className="mb-16 mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-sm"
          >
            <div className="aspect-[16/10] animate-pulse bg-ink/10" />
            <div className="space-y-3 p-5">
              <div className="h-6 w-3/4 animate-pulse rounded-xl bg-ink/10" />
              <div className="h-4 w-1/2 animate-pulse rounded-full bg-ink/10" />
              <div className="h-4 w-2/3 animate-pulse rounded-full bg-ink/10" />
              <div className="h-10 animate-pulse rounded-full bg-ink/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
