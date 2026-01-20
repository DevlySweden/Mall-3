import { useEffect } from "react"
import "./styles/global.css"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Projects from "./components/Projects"
import Gallery from "./components/Gallery"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import useReducedMotion from "./hooks/useReducedMotion"

const App = () => {
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = prefersReducedMotion
      ? "true"
      : "false"
  }, [prefersReducedMotion])

  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
