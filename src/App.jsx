import './App.css'
import Topbar from './components/Topbar.jsx'
import Hero from './components/Hero.jsx'
import Expertise from './components/Expertise.jsx'
import Journey from './components/Journey.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="page">
      <Topbar />
      <Hero />
      <Expertise />
      <Journey />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
