import { ArrowUpRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

type Project = {
  number: string
  name: string
  category: string
  description: string
  contribution: string
  technologies: string[]
  visualText: string
  visualLabel: string
  visualStyle: string
  size: string
  image: string
  liveUrl: string
  githubUrl?: string
}

const projects: Project[] = [
  {
     number: '01',
  name: 'Isty World',
  category: 'Interactive Digital Experience',
  description:
    'A personalised interactive birthday experience featuring guest wishes, a private passcode-protected room, animated memories, a surprise letter and an admin dashboard for managing submissions.',
  contribution: 'Design & frontend development',
  technologies: [
    'React',
    'JavaScript (ES6+)',
    'CSS3',
    'Framer Motion',
    'Supabase',
  ],
  visualText: 'ISTY WORLD',
  visualLabel: 'A celebration beyond the ordinary.',
  visualStyle: 'from-rose-950 via-[#49202e] to-[#1c1017]',
  size: 'md:col-span-7',
  image: '/images/projects/isty-world.webp',
  liveUrl: 'https://istyworld.netlify.app/',
  githubUrl: 'https://github.com/AkinJosh8/isty-piece',
},

  {
    number: '02',
    name: 'Abdullah Azeez Portfolio',
    category: 'Geospatial & GIS Portfolio',
    description:
      'A premium portfolio website for a geospatial analyst, showcasing GIS projects, spatial analysis, remote sensing research and urban planning work.',
    contribution: 'Client website design & development',
    technologies: [
      'React 19',
      'Vite 8',
      'React Router 7',
      'Framer Motion',
      'React Simple Maps',
    ],
    visualText: 'GEO / SPACE',
    visualLabel: 'Mapping insights. Shaping places.',
    visualStyle: 'from-indigo-950 via-[#202044] to-[#11111c]',
    size: 'md:col-span-5',
    image: '/images/projects/abdullah-portfolio.webp',
    liveUrl: 'https://abdazeez-geospatial.netlify.app/',
    githubUrl: 'https://github.com/AkinJosh8/abdullah-geospatial-portfolio'
  },
{
  number: '03',
  name: 'TrakSend',
  category: 'Logistics & Delivery SaaS',
  description:
    'Contributing to the ongoing development of a logistics and delivery management platform as part of its frontend development team. My work involves navigating the existing codebase, maintaining frontend functionality and implementing updates to improve the product experience.',
  contribution: 'Frontend Development Team',
  technologies: [
    'React',
    'TypeScript',
    'Tailwind CSS',
  ],
  visualText: 'TRAKSEND',
  visualLabel: 'Delivery, made simpler.',
  visualStyle: 'from-emerald-950 via-[#123b35] to-[#101b19]',
  size: 'md:col-span-5',
  image: '/images/projects/traksend.webp',
  liveUrl: 'https://traksend.com/',
},

{
  number: '04',
  name: 'Chukks Kitchen',
  category: 'Food Ordering Application',
  description:
    'A responsive food ordering application built for a Nigerian food brand. Customers can explore meals, manage cart quantities, review orders and complete a checkout flow, with cart data persisted across browser sessions.',
  contribution: 'Frontend design & development',
  technologies: [ 'React 19', 'JavaScript','Vite', 'React Router', 'CSS3', 'LocalStorage',],
  visualText: 'CHUKKS',
  visualLabel: 'A better way to order food.',
  visualStyle: 'from-orange-950 via-[#482313] to-[#17100c]',
  size: 'md:col-span-7',
  image: '/images/projects/chukks-kitchen.webp',
  liveUrl: 'https://chukks-kitchen.netlify.app/',
  githubUrl: 'https://github.com/AkinJosh8/food-ordering',
 
},
{
  number: '05',
  name: 'AKJ Weather',
  category: 'Weather & API Integration',
  description:
    'A responsive React weather application powered by the OpenWeather API. Search cities worldwide, access weather information using geolocation, explore five-day forecasts, switch temperature units and revisit recent searches.',
  contribution: 'Personal project / Frontend development',
  technologies: [
    'React.js',
    'JavaScript',
    'Vite',
    'CSS3',
    'OpenWeather API',
    'LocalStorage',
  ],
  visualText: 'AKJ WEATHER',
  visualLabel: 'Weather information, at a glance.',
  visualStyle: 'from-sky-950 via-[#163b56] to-[#101923]',
  size: 'md:col-span-6 md:col-start-4',
  image: '/images/projects/akj-weather.webp',
  liveUrl: 'https://akj-weather.netlify.app/',
  githubUrl: 'https://github.com/AkinJosh8/weather-app',
},
]

const SelectedWork = () => {
  return (
    <section className="border-t border-border px-6 py-20 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <ScrollReveal>
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-accent">
              Selected Work / 2024 - 2026
            </p>

            <h2 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Building with <span className="text-muted">purpose.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-muted">
            A selection of projects and collaborative experiences where I've
            turned ideas into functional, user-focused web experiences.
          </p>
        </div>
        </ScrollReveal>

        {/* Project grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {projects.map((project, index) => (
            <ScrollReveal key={project.number} delay={index * 0.1} className={project.size}>
            <article className= "group">
             {/* Project visual */}
              <div className="group/image relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-card">
                <img
                  src={project.image}
                  alt={`${project.name} website screenshot`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/image:scale-105"
                  loading="lazy"
                />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                  {project.number}
                </span>
              </div>

              {/* Project information */}
              <div className="flex flex-col gap-5 px-1 py-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 text-xs uppercase tracking-widest text-muted">
                      {project.contribution}
                    </p>

                    <h3 className="font-heading text-2xl font-semibold text-foreground transition-colors group-hover:text-accent">
                      {project.name}
                    </h3>
                  </div>

                  <ArrowUpRight
                    size={22}
                    className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </div>

                <p className="max-w-xl text-sm leading-7 text-muted">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
                    >
                      {technology}
                    </span>
                    
                  ))}
                  
<div className="flex flex-wrap items-center gap-3 pt-2">
  <a
    href={project.liveUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`View ${project.name} live preview`}
    className="group/link inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-[#090909] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(255,130,37,0.2)] active:scale-95" >
    Live Preview
    <ArrowUpRight
      size={15}
      className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
    />
  </a>

  {project.githubUrl && (
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent active:scale-95"
    >
      Source Code
      <ArrowUpRight
        size={15}
        className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
    </a>
  )}
</div>

                </div>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SelectedWork