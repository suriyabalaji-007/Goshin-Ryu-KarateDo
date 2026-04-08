import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Kata from './components/Kata'
import Kumite from './components/Kumite'
import Instructors from './components/Instructors'
import MediaGallery from './components/MediaGallery'
import Branches from './components/Branches'
import Events from './components/Events'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Kata />
        <Kumite />
        <Instructors />
        <MediaGallery />
        <Branches />
        <Events />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
