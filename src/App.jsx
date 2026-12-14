import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, CtaBand, Experience, Features, Projects, Services } from './components/Sections'
import { Contact, Footer } from './components/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <About />
        <Services />
        <Projects />
        <Experience />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
