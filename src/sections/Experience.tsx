type ExperienceItem = {
  number: string
  role: string
  organisation: string
  period: string
  type: string
  workMode: 'Remote' | 'On-site'
  description: string
  skills: string[]
}

const experiences: ExperienceItem[] = [  
  {
    number: '01',
    role: 'Frontend Developer',
    organisation: 'TrakSend',
    period: 'Present',
    type: 'Development Team',
    workMode: 'Remote',
    description:
      'Contributing to the ongoing development of a logistics and delivery management platform. Working within an existing React and TypeScript codebase to implement frontend updates, maintain functionality and improve user experience.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Team Collaboration'],
  },
  {
    number: '02',
    role: 'Frontend Development Intern',
    organisation: 'Truemind Innovations',
    period: 'Feb 2026 - Apr 2026',
    type: 'Internship',
    workMode: 'Remote',
    description:
      'Gained practical frontend development experience through building responsive web interfaces, translating design concepts into functional components and working with modern frontend technologies.',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive Design'],
  },
  {
    number: '03',
    role: 'Frontend Intern (NYSC)',
    organisation: 'New Horizons Company',
    period: 'Apr 2025 - Mar 2026',
    type: 'National Youth Service Corps',
    workMode: 'On-site',
    description:
      'Developed and improved frontend development skills through practical web development tasks, working with website interfaces and applying HTML, CSS and JavaScript to build functional user experiences.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Frontend Development'],
  },
  {
    number: '04',
    role: 'Town Planning Intern',
    organisation: 'Ministry of Physical Planning, Ibadan',
    period: 'Sep 2023 - Feb 2024',
    type: 'Internship',
    workMode: 'On-site',
    description:
      'Gained practical exposure to urban and regional planning processes, spatial development considerations and professional planning activities.',
    skills: ['Urban Planning', 'Research', 'Analysis', 'Documentation'],
  },
]

function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border px-6 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-accent">
            Experience
          </p>

          <h2
            id="experience-heading"
            className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            Where I've
            <span className="text-muted"> made an impact.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-muted">
            My professional journey through frontend development,
            collaborative projects and practical industry experience.
          </p>
        </div>

        {/* Experience timeline */}
        <div className="border-t border-border">
          {experiences.map((experience) => (
            <article
              key={experience.number}
              className="grid grid-cols-1 gap-6 border-b border-border py-10 md:grid-cols-12 md:gap-10 md:py-12"
            >
              {/* Number and period */}
              <div className="flex justify-between md:col-span-3 md:block">
                <span className="text-sm font-medium text-accent">
                  {experience.number}
                </span>

                <p className="text-sm text-muted md:mt-5">
                  {experience.period}
                </p>
              </div>

              {/* Role and description */}
              <div className="md:col-span-9">
                <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-foreground">
                      {experience.role}
                    </h3>

                    <p className="mt-2 text-base text-muted">
                      {experience.organisation}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="w-fit rounded-full border border-border px-3 py-1.5 text-xs text-muted">
                        {experience.type}
                    </span>

                    <span className="w-fit rounded-full border border-border px-3 py-1.5 text-xs text-muted">
                        {experience.workMode}
                    </span>
                 </div>
                </div>

                <p className="max-w-3xl text-sm leading-8 text-muted">
                  {experience.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience