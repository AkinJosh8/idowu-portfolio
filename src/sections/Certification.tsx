import { ArrowUpRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

type Certification = {
  number: string
  title: string
  issuer: string
  year: string
  category: string
  image: string
}

const certifications: Certification[] = [
  {
    number: '01',
    title: 'Frontend Web Development',
    issuer: 'Truemind Innovations Limited',
    year: '2026',
    category: 'Web Development',
    image: '/certificates/truemind-frontend-certificate.jpg',
  },
  {
    number: '02',
    title: 'Frontend Web Development',
    issuer: 'New Horizons Company',
    year: '2025',
    category: 'Web Development',
    image: '/certificates/new-horizons-frontend-certificate.jpg',
  },
]

function Certifications() {
  return (
    <section aria-labelledby="certifications-heading" className="border-t border-border px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-16">
        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent"> Professional Development </p>
          <h2 id="certifications-heading" className="font-heading text-3xl font-semibold tracking-tight md:text-5xl" >
            Certifications<span className="text-accent">.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            Professional training and certifications that complement my
            frontend development skills and technical background.
          </p>
        </div>
        </ScrollReveal>

        <div className="border-t border-border">
            {certifications.map((certification, index) => (
        <ScrollReveal key={certification.number} delay={index * 0.15} >
          <article className="grid gap-5 border-b border-border py-8 md:grid-cols-[80px_1fr_auto] md:items-center">
            <span className="text-sm text-muted">
              {certification.number}
            </span>
            <div>
              <h3 className="font-heading text-xl font-semibold md:text-2xl">
              {certification.title}
              </h3>
              <p className="mt-2 text-sm text-muted">
              {certification.issuer}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <span className="rounded-full border border-border px-4 py-2 text-xs text-muted">
              {certification.category}
              </span>
              <span className="text-sm text-foreground">
              {certification.year}
              </span>
              <a href={certification.image} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-foreground" aria-label={`View ${certification.issuer} certificate`}>
              View Certificate <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        </ScrollReveal>
        ))}
      </div>
      </div>
    </section>
  )
}

export default Certifications