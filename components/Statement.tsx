'use client'

import { useEffect, useRef } from 'react'
import { business, statement } from './content'

interface Token {
  text: string
  strong: boolean
}

function tokenize(text: string): Token[] {
  return text.split(' ').map((word) => {
    const strong = word.startsWith('*') && word.endsWith('*')
    return { text: strong ? word.slice(1, -1) : word, strong }
  })
}

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = Array.from(el.querySelectorAll<HTMLElement>('.w'))
    if (!words.length) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) {
      words.forEach((w) => w.classList.add('is-on'))
      return
    }

    let raf = 0
    let last = -1

    const draw = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.85
      const end = vh * 0.45
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / Math.max(1, start - end + rect.height)),
      )
      const count = Math.round(progress * words.length)
      if (count === last) return
      last = count
      words.forEach((w, i) => w.classList.toggle('is-on', i < count))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }

    draw()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const tokens = tokenize(statement.text)

  return (
    <section className="section statement-sec" id="statement" data-moment="word-highlight">
      <div className="wrap">
        <p className="statement" ref={ref}>
          {tokens.map((token, i) => (
            <span key={`${token.text}-${i}`}>
              {token.strong ? (
                <strong>
                  <span className="w">{token.text}</span>
                </strong>
              ) : (
                <span className="w">{token.text}</span>
              )}
              {i < tokens.length - 1 ? ' ' : null}
            </span>
          ))}
        </p>

        <div className="statement-foot">
          <span>
            {business.address.line1}, {business.address.line2}
          </span>
          <a href={business.maps} target="_blank" rel="noreferrer">
            Find the workshop
          </a>
        </div>
      </div>
    </section>
  )
}
