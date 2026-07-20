import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Products } from './components/Products'
import { About } from './components/About'
import { Booking } from './components/Booking'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-svh bg-pure-white text-graphite-black">
      <Header />
      <main>
        <Hero />
        <Products />
        <About />
        <Booking />
      </main>
      <Footer />
    </div>
  )
}
