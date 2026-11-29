'use client'

import { useState } from 'react'
import Nav from './Nav'
import Hero from './Hero'
import Services from './Services'
import Work from './Work'
import Statement from './Statement'
import Visit from './Visit'
import Closing from './Closing'
import PhoneBar from './PhoneBar'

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
