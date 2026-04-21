import Header from './components/Header'
import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />

      <a href="https://wa.me/224621859540" className="whatsapp" target="_blank">
        💬
      </a>
    </>
  )
}


export default App


