import About from "./About"
import Benefit from "./Benefit"
import Program from "./Program"
import Hero from "./Hero"
import Navbar from "./Navbar"
import Testimoni from "./Testimoni"
import Contact from "./Contact"
import Footer from "./Footer"
import { useEffect } from "react"
import { supabaseData } from "./function/supabaseData"
import { useState } from "react"

function App() {

 return(
  <div className="w-full">
    <Navbar />
    <main>
      <Hero/>
      <About/>
      <Benefit/>
      <Program/>
      <Testimoni/>
      <Contact/>
      <Footer/>
    </main>
  </div>
 )
}

export default App
