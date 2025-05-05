import React from 'react'
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Menu from "./components/Menu.jsx"
import Contact from './components/Contact.jsx'
import './index.css'
import About from './components/About.jsx'
const App = () => {
  return (
   <>
   <main className='overflow-x-hidden'>
    <Navbar/>
    <Hero/>
    <Menu/>
<About/>
<Contact/>
    </main>
    </>
  )
}

export default App
