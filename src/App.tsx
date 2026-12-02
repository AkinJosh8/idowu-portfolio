import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LazySection from './components/LazySection'
import Hero from './sections/Hero'



function App() {
  return (
    <>
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <LazySection id="work" importComponent={() => import('./sections/SelectedWork')} />
      <LazySection id="about" importComponent={() => import('./sections/About')} />
      <LazySection id="technologies" importComponent={() => import('./sections/Technologies')} />
      <LazySection id="experience" importComponent={() => import('./sections/Experience')} />
      <LazySection id="education" importComponent={() => import('./sections/Education')} />
      <LazySection id="certifications" importComponent={() => import('./sections/Certification')} />
      <LazySection id="services" importComponent={() => import('./sections/Services')} />
      <LazySection id="contact" importComponent={() => import('./sections/Contact')} />
    </main>
    <Footer />
    </>
  )
}

export default App