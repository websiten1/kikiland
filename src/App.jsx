import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Promo from './components/Promo'
import Partners from './components/Partners'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Promo />
        <Partners />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
