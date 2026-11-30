function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="border-t border-border px-6 py-28 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Academic Background
          </p>
          <h2 id="education-heading" className="font-heading text-3xl font-semibold tracking-tight md:text-5xl" >
            Education<span className="text-accent">.</span>
          </h2>
        </div>
        <div className="grid gap-8 border-t border-border py-8 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-sm text-muted">2018 - 2024</p>
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold md:text-2xl">
              Federal University of Technology, Akure
            </h3>
            <p className="mt-2 text-base text-muted">
              Bachelor of Technology (B.Tech) in Urban and Regional Planning
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="rounded-full border border-border px-4 py-2 text-sm text-foreground">
                Second Class Upper Division
              </span>
              <span className="rounded-full border border-border px-4 py-2 text-sm text-foreground">
                CGPA: 3.88/5.00
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education