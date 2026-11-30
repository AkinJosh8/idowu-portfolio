import { ArrowUpRight, Code2, MonitorSmartphone, Palette, Wrench,} from 'lucide-react'

const services = [
  {
    number: '01',
    title: 'Website Development',
    description: 'Responsive business and portfolio websites with SEO-friendly structure and implementation.',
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
    <section id="services" aria-labelledby="services-heading" className="border-t border-border px-6 py-28 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">  What I Can Do </p>
            <h2 id="services-heading" className="font-heading text-3xl font-semibold tracking-tight md:text-5xl">
              Services<span className="text-accent">.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted">
            I help individuals and businesses turn their ideas into
            functional, responsive and engaging digital experiences.
          </p>
        </div>
        <div className="grid border-l border-t border-border md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <article key={service.number} className="group border-b border-r border-border p-8 transition-colors duration-300 hover:bg-card md:p-10" >
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-sm text-muted">
                    {service.number}
                  </span>
                  <Icon size={24} strokeWidth={1.5} className="text-accent transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="font-heading text-xl font-semibold md:text-2xl"> {service.title} </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted"> {service.description} </p>
                <div className="mt-8 flex items-center gap-2 text-sm font-medium text-accent"> Let's work together <ArrowUpRight size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
