const technologyGroups = [
  {
    category: 'Frontend Development',
    description: 'Building responsive and interactive user interfaces.',
    technologies: ['HTML5','CSS3','JavaScript','TypeScript','React.js','Tailwind CSS','React Router','Framer Motion'],
  },
  {
    category: 'Tools & Platforms',
    description: 'Tools I use to build, manage and deploy projects.',
    technologies: ['Git', 'GitHub', 'Vite', 'VS Code', 'Netlify', 'Vercel'],
  },
  {
    category: 'Backend & Data',
    description: 'Working with data, APIs and backend services.',
    technologies: ['Supabase','REST APIs','LocalStorage'],
  },
]

function Technologies() {
  return (
    <section
      id="technologies"
      aria-labelledby="technologies-heading"
      className="border-t border-border px-6 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-16">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-accent">
            Technologies & Tools
          </p>

          <h2
            id="technologies-heading"
            className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            The tools behind
            <span className="text-muted"> the work.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
            Technologies and tools I use to build responsive websites,
            interactive web applications and functional digital experiences.
          </p>
        </div>

        {/* Technology groups */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {technologyGroups.map((group, index) => (
            <article
              key={group.category}
              className="rounded-2xl border border-border bg-card p-7 transition-colors duration-300 hover:border-accent/40 md:p-8"
            >
              <span className="mb-8 block text-sm font-medium text-accent">
                0{index + 1}
              </span>

              <h3 className="mb-3 font-heading text-xl font-semibold text-foreground">
                {group.category}
              </h3>

              <p className="mb-8 text-sm leading-7 text-muted">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-border px-3 py-2 text-xs font-medium text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Technologies
