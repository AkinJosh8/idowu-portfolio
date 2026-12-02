
import {
  ArrowUpRight,
  Code2,
  MonitorSmartphone,
  Palette,
  Wrench,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const services = [
  {
    number: '01',
    title: 'Website Development',
    description:
      'Responsive business and portfolio websites with SEO-friendly structure and implementation.',
    icon: MonitorSmartphone,
  },
  {
    number: '02',
    title: 'Frontend Development',
    description: 'Interactive web applications using React.',
    icon: Code2,
  },
  {
    number: '03',
    title: 'UI Implementation',
    description: 'Turning designs into functional interfaces.',
    icon: Palette,
  },
  {
    number: '04',
    title: 'Website Improvements',
    description: 'Responsive fixes, UI refinements and enhancements.',
    icon: Wrench,
  },
]

function Services() {
  return (
    <section
      aria-labelledby="services-heading"
      className="border-t border-border px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <ScrollReveal className="mb-16">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">
                What I Can Do
              </p>

              <h2
                id="services-heading"
                className="font-heading text-3xl font-semibold tracking-tight md:text-5xl"
              >
                Services<span className="text-accent">.</span>
              </h2>
            </div>

            <p className="max-w-md text-base leading-7 text-muted">
              I help individuals and businesses turn their ideas into
              functional, responsive and engaging digital experiences.
            </p>
          </div>
        </ScrollReveal>

        {/* Individual service cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <ScrollReveal
                key={service.number}
                delay={index * 0.12}
              >
                <article className="group h-full rounded-2xl border border-border bg-card p-8 shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)] md:p-10">
                  <div className="mb-10 flex items-center justify-between">
                    <span className="text-sm font-medium text-muted">
                      {service.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 transition-all duration-300 group-hover:scale-105 group-hover:bg-accent/20">
                      <Icon
                        size={23}
                        strokeWidth={1.5}
                        className="text-accent"
                      />
                    </div>
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-foreground transition-colors duration-300 group-hover:text-accent md:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-muted">
                    {service.description}
                  </p>

                <a
  href="#contact"
  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-accent"
>
  <span>Let's work together</span>

  <ArrowUpRight
    size={16}
    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  />
</a>
                </article>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services