'use client'

import { useEffect, useState } from 'react'
import { business, nav } from './content'
import { Arrow } from './Icons'

interface NavProps {
  solid?: boolean
}

export default function Nav({ solid = false }: NavProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    // The sheet and its toggle belong to the narrow layout; close if the screen widens.
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWide = () => {
      if (wide.matches) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      <header className="nav">
        <div className="wrap nav__in">
          <a className="logo" href="#top" onClick={() => setOpen(false)} aria-label={`${business.nameEn}, glass and aluminium works, back to top`}>
            <img className="logo__mark" src="/logo.svg" alt="" width="36" height="36" />
            <span>
              <span className="logo__bn" lang="bn">
                {business.nameBn}
              </span>
              <span className="logo__en">Glass &amp; Aluminium Works</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} className="nav__link" href={item.href}>
                {item.label}
              </a>
            ))}
            <a className="nav__link" href={business.phones[0].href}>
              Call
            </a>
          </nav>

          <div className="nav__actions">
            <a className="btn btn--primary" href="#visit" onClick={() => setOpen(false)}>
              Request a quote
            </a>
            <button
              type="button"
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="menu-sheet"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="sheet" id="menu-sheet">
          <nav className="sheet__links" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} className="sheet__link" href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a className="sheet__link" href={business.phones[0].href} onClick={() => setOpen(false)}>
              Call
            </a>
          </nav>

          <div className="sheet__foot">
            <a className="btn btn--primary" href="#visit" onClick={() => setOpen(false)}>
              Request a quote <Arrow />
            </a>
            <p>
              {business.address.line1}, {business.address.line2}
              <br />
              <a href={business.phones[0].href}>{business.phones[0].label}</a>
            </p>
          </div>
        </div>
      )}
    </>
  )
}
