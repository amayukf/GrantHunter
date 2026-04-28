export function SkeletonCard() {
  return (
    <div className="relative p-6 rounded-xl border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] overflow-hidden">
      {/* Shimmer overlay */}
      <div className="absolute inset-0 animate-shimmer" />

      <div className="relative z-10 flex flex-col gap-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-2">
            <div className="w-48 h-5 bg-[rgba(255,255,255,0.06)] rounded-md" />
            <div className="w-32 h-4 bg-[rgba(255,255,255,0.04)] rounded-md" />
          </div>
          <div className="w-24 h-8 bg-[rgba(255,255,255,0.06)] rounded-full" />
        </div>

        {/* Award + deadline */}
        <div className="flex gap-4">
          <div className="w-36 h-4 bg-[rgba(255,255,255,0.04)] rounded-md" />
          <div className="w-28 h-4 bg-[rgba(255,255,255,0.04)] rounded-md" />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <div className="w-full h-3 bg-[rgba(255,255,255,0.03)] rounded-md" />
          <div className="w-4/5 h-3 bg-[rgba(255,255,255,0.03)] rounded-md" />
        </div>

        {/* Score bars */}
        <div className="flex flex-col gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-16 h-3 bg-[rgba(255,255,255,0.03)] rounded-md" />
              <div className="flex-1 h-1.5 bg-[rgba(255,255,255,0.04)] rounded-full" />
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-2">
          <div className="flex-1 h-10 bg-[rgba(245,158,11,0.1)] rounded-lg" />
          <div className="w-28 h-10 bg-[rgba(255,255,255,0.04)] rounded-lg" />
        </div>
      </div>
    </div>
  )
}
