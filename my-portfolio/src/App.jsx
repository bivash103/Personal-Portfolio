import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      
       <div className='max-w-7xl mx-auto px-4 overflow-x-hidden'>
          <Navbar/>
          <Hero/>
          <About/>
          <Skills/>
          <Projects/>
          <Contact/>
     </div>
     <Footer/>

    </>
    
  )
}

export default App
