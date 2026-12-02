function SectionSkeleton() {
  return (
    <div
      className="mx-auto min-h-[500px] w-full max-w-7xl animate-pulse px-6 py-24 md:px-12"
      aria-hidden="true"
    >
      {/* the section heading */}
      <div className="mb-12 space-y-4">
        <div className="h-3 w-24 rounded bg-white/10" />
        <div className="h-9 w-2/3 max-w-md rounded bg-white/10" />
        <div className="h-3 w-full max-w-lg rounded bg-white/5" />
      </div>

      {/* the content placeholders */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="h-48 rounded-xl bg-white/5" />
        <div className="h-48 rounded-xl bg-white/5" />
      </div>
    </div>
  )
}

export default SectionSkeleton