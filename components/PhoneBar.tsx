'use client'

import { useEffect, useState } from 'react'
import { Arrow } from './Icons'

export default function PhoneBar() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    let raf = 0

    const check = () => {
      raf = 0
      const hero = document.getElementById('top')
      const visit = document.getElementById('visit')
      if (!hero || !visit) return
      const pastHero = window.scrollY > hero.offsetHeight * 0.75
      const visitRect = visit.getBoundingClientRect()
      const visitOnScreen = visitRect.top < window.innerHeight * 0.9 && visitRect.bottom > 0
      setShown(pastHero && !visitOnScreen)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }

    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <nav className={`actionbar${shown ? ' is-shown' : ''}`} aria-label="Request a quote">
      <a className="btn btn--primary" href="#visit" tabIndex={shown ? 0 : -1} aria-hidden={!shown}>
        Request a quote <Arrow />
      </a>
    </nav>
  )
}
