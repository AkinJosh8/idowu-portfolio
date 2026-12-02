import { ArrowUpRight } from 'lucide-react'

const Navbar = () => {
  return (
    <header className="w-full border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#home" className="font-heading text-2xl font-bold tracking-tight" >
          IA<span className="text-accent">.</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#work" className="transition-colors hover:text-foreground"> Work </a>
          <a href="#about" className="transition-colors hover:text-foreground">   About </a>
          <a href="#services" className="transition-colors hover:text-foreground"> Services</a>
          <a href="#contact" className="transition-colors hover:text-foreground">  Contact </a>
        </div>
        <a href="#contact" className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent">
        Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  )
}

export default Navbar