import { ArrowDown, ArrowUpRight } from 'lucide-react'

const Hero = () => {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-center px-6 py-24"
    >
      <p className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-accent">
        Frontend Developer
      </p>

      <h1 className="max-w-5xl font-heading text-5xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-6xl md:text-8xl">
        Turning ideas into functional{' '}
        <span className="text-accent">digital experiences.</span>
      </h1>

      <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <p className="max-w-xl text-base leading-8 text-muted md:text-lg">
          I'm Idowu Akinleye, a frontend developer focused on building
          responsive, intuitive and engaging web experiences.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-background transition-transform hover:-translate-y-1"
          >
            Explore My Work
            <ArrowUpRight size={18} />
          </a>

          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            Let's Connect
          </a>
        </div>
      </div>

      <div className="mt-20 flex items-center justify-between border-t border-border pt-6">
        <div className="flex items-center gap-5 text-muted">
          <a href="https://github.com/AkinJosh8" target="_blank" rel="noreferrer" aria-label="GitHub">
            {/* <GithubIcon size={20} /> */}
          </a>
          <a href="https://linkedin.com/in/idowu-akinleye-6a4156358" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            {/* <LinkedinIcon size={20} /> */}
          </a>
        </div>

        <a href="#work" className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
          Scroll to explore
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  )
}

export default Hero
