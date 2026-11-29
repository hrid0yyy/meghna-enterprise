'use client'

import { useState } from 'react'
import Nav from './Nav.jsx'
import Hero from './Hero.jsx'
import Services from './Services.jsx'
import Work from './Work.jsx'
import Statement from './Statement.jsx'
import Visit from './Visit.jsx'
import Closing from './Closing.jsx'
import PhoneBar from './PhoneBar.jsx'

export default function Home() {
  const [need, setNeed] = useState('')

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Services onPick={setNeed} />
        <Work />
        <Statement />
        <Visit need={need} setNeed={setNeed} />
      </main>
      <Closing />
      <PhoneBar />
    </>
  )
}
