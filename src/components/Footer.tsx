import { ArrowUpRight } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#home" className="font-heading text-2xl font-bold tracking-tight">
              IA<span className="text-accent">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              Building thoughtful digital experiences through clean,
              functional and user-focused frontend development.
            </p>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-6 text-sm text-muted">
                <li><a href="#work" className="transition-colors hover:text-accent"> Work</a></li>
                <li><a href="#about" className="transition-colors hover:text-accent">  About </a> </li>
                <li><a href="#services" className="transition-colors hover:text-accent">  Services</a></li>
                <li> <a href="#contact" className="transition-colors hover:text-accent">  Contact</a></li>
              </ul>
            </nav>
            <div className="flex items-center gap-4">
              <a href="https://github.com/AkinJosh8" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-muted transition-colors hover:text-accent">
                <FaGithub size={19} />
              </a>
              <a href="https://www.linkedin.com/in/idowu-akinleye/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-muted transition-colors hover:text-accent">
                <FaLinkedinIn size={19} />
              </a>
              <a href="mailto:idowujoshua241@gmail.com" aria-label="Send an email" className="text-muted transition-colors hover:text-accent">
                <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>  © {currentYear} Idowu Akinleye. All rights reserved.</p>
          <a href="#home" className="transition-colors hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer