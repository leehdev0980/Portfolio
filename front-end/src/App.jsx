import { useState } from 'react'
import { ScrollTrigger, SplitText} from 'gsap/all'
import { gsap } from 'gsap'
import Header from './Header'
import Footer from './Footer'
import Hero from './Hero'
import Contact from './Contact'
import Skills from './Skills'
import Experience from './Experience'
import Socials from './Socials'

gsap.registerPlugin(ScrollTrigger, SplitText);


function App() {

  return (
    <>
      <Header />
      <Hero />
      <Skills />
      <Experience />
      <Socials />
      <Contact />
      <Footer />
    </>
  )
}

export default App
