import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import Features    from './components/Features'
import Testimonials from './components/Testimonials'
import Pricing     from './components/Pricing'
import Contact     from './components/Contact'
import Footer      from './components/Footer'

/**
 * App.jsx
 * Root component – assembles all page sections in order.
 * Each section has an id that matches the navbar anchor links.
 */
export default function App() {
  return (
    <>
      {/* Fixed top navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}
