import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import SelectedWork from './sections/SelectedWork'
import About from './sections/About'
import Technologies from './sections/Technologies'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Certification from './sections/Certification'
import Services from './sections/Services'
import Contact from './sections/Contact'

function App() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <SelectedWork />
      <About />
      <Technologies />
      <Experience />
      <Education />
      <Certification />
      <Services />
      <Contact />
    </main>
  )
}

export default App
