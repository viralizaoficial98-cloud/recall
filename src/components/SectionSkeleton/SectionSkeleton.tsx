/** Lightweight placeholder shown while a lazy-loaded section's chunk is still downloading. */
export default function SectionSkeleton({ height = 480 }: { height?: number }) {
  return (
    <div className="section-y bg-white" style={{ minHeight: height }} aria-hidden="true">
      <div className="container-x animate-pulse">
        <div className="mx-auto h-4 w-24 rounded bg-brand-gray-200" />
        <div className="mx-auto mt-4 h-8 w-72 max-w-full rounded bg-brand-gray-200" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 rounded-2xl bg-brand-gray-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
