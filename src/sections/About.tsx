import ScrollReveal from '../components/ScrollReveal'

function About() {
  return (
    <section aria-labelledby="about-heading" className="border-t border-border px-6 py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <ScrollReveal className="md:col-span-5">
          <div className="md:col-span-5">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-accent">  About Me </p>
            <h2 id="about-heading" className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              More than just <span className="text-muted"> writing code.</span>
            </h2>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.15} className="md:col-span-7">
        <div className="flex flex-col gap-6">
          <p className="text-lg leading-9 text-foreground">
            I'm Idowu Akinleye, a Frontend Developer based in Nigeria,
            focused on building responsive websites and interactive web
            applications. I work primarily with React.js, JavaScript and
            TypeScript, turning ideas and designs into functional,
            accessible and user-friendly digital experiences.
          </p>
          <p className="text-base leading-8 text-muted">
            My academic background in Urban and Regional Planning shaped
            how I approach problems: understanding the bigger picture,
            paying attention to details and thinking about how individual
            elements work together. I bring that same mindset into the
            websites and applications I build.
          </p>
          <p className="text-base leading-8 text-muted">
            I'm always exploring better ways to build for the web,
            improving my skills and learning through practical projects
            and collaboration with other developers.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest text-muted"> Based in </p>
              <p className="font-medium text-foreground">Nigeria</p>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest text-muted"> Background </p>
              <p className="font-medium text-foreground"> Urban & Regional Planning </p>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest text-muted"> Focus </p>
              <p className="font-medium text-foreground"> Frontend Development </p>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default About