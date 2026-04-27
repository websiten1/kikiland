import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Promo from './components/Promo'
import Partners from './components/Partners'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import OwnerModal from './components/OwnerModal'

export default function App() {
  return (
    <>
      <OwnerModal />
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
    </>
  )
}
