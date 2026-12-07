'use client'

import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, Dispatch, FormEvent, SetStateAction } from 'react'
import { business, quoteOptions } from './content'
import { Arrow } from './Icons'
import { isPhoneNumber, toAsciiDigits } from './phone'

interface VisitProps {
  need: string
  setNeed: Dispatch<SetStateAction<string>>
}

interface FormValues {
  name: string
  phone: string
  message: string
}

type FieldErrors = Partial<Record<keyof FormValues, string>>

export default function Visit({ need, setNeed }: VisitProps) {
  const [values, setValues] = useState<FormValues>({ name: '', phone: '', message: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState('')
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState('')
  // Submitting before React is running would reload the page and lose the fields.
  const [ready, setReady] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)

  useEffect(() => setReady(true), [])

  // Anything shown about an earlier submit is stale once the request changes.
  useEffect(() => {
    setDraft('')
    setCopied('')
    setStatus('')
  }, [values, need])

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft)
      setCopied('Copied.')
    } catch {
      setCopied('Could not copy. Select the text above instead.')
    }
  }

  const set =
    (key: keyof FormValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target
      setValues((v) => ({ ...v, [key]: value }))
      if (errors[key]) setErrors((errs) => ({ ...errs, [key]: '' }))
    }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: FieldErrors = {}
    if (!values.name.trim()) next.name = 'Write the name we should ask for.'
    if (!values.phone.trim()) next.phone = 'Write a number we can call.'
    else if (!isPhoneNumber(values.phone))
      next.phone = 'Write a phone number with 7 to 15 digits.'

    setErrors(next)
    const count = Object.keys(next).length
    if (count) {
      setDraft('')
      setStatus(`${count} ${count === 1 ? 'field needs' : 'fields need'} a look.`)
      if (next.name) nameRef.current?.focus()
      else phoneRef.current?.focus()
      return
    }

    const subject = `Quote request: ${need || 'glass and aluminium'}`
    const body = [
      `Name: ${values.name}`,
      `Phone: ${toAsciiDigits(values.phone.trim())}`,
      `Needed: ${need || 'not chosen'}`,
      '',
      values.message || '',
    ].join('\n')

    // A mailto link gives no sign of success or failure, so always offer another way.
    setStatus('Not sent yet. Press send in your email app.')
    setDraft(body)
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="section" id="visit">
      <div className="wrap">
        <div className="sec-head">
          <h2>Visit the workshop</h2>
          <p className="lead">
            Tell us the opening and the finish. We measure on site, give you a price, then cut and fit.
          </p>
        </div>

        <div className="visit__grid">
          <div className="visit__panel">
            <p className="label">Workshop</p>
            <address className="visit__address">
              {business.address.line1}
              <br />
              {business.address.line2}
            </address>
            <p className="visit__landmark">{business.address.landmark}</p>

            <div className="visit__contacts">
              {business.phones.map((phone) => (
                <a key={phone.href} href={phone.href}>
                  {phone.label}
                </a>
              ))}
              <a href={`mailto:${business.email}`}>Email us</a>
            </div>

            <a
              className="btn btn--secondary"
              href={business.maps}
              target="_blank"
              rel="noreferrer"
            >
              Get directions <Arrow />
            </a>
          </div>

          <div className="quote">
            <h3 className="quote__title">Request a quote</h3>
            <p className="quote__note">Four lines is enough. You send it from your email app, and we reply by phone.</p>

            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__row form__row--two">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    ref={nameRef}
                    type="text"
                    name="name"
                    autoComplete="name"
                    maxLength={80}
                    value={values.name}
                    onChange={set('name')}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p className="field__error" id="name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    ref={phoneRef}
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={30}
                    value={values.phone}
                    onChange={set('phone')}
                    aria-invalid={errors.phone ? 'true' : undefined}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && (
                    <p className="field__error" id="phone-error">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="need">What you need</label>
                <select id="need" name="need" value={need} onChange={(e) => setNeed(e.target.value)}>
                  <option value="">Choose one</option>
                  {quoteOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="message">The opening, size or finish</label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  maxLength={1000}
                  value={values.message}
                  onChange={set('message')}
                />
              </div>

              <div className="form__actions">
                <button className="btn btn--primary" type="submit" disabled={!ready}>
                  Request a quote <Arrow />
                </button>
                <p className="form__status" role="status">
                  {status}
                </p>
              </div>

              {draft && (
                <div className="form__fallback">
                  <p>
                    No email app opened? Call{' '}
                    <a href={business.phones[0].href}>{business.phones[0].label}</a>, or send these
                    details to {business.email}.
                  </p>
                  <pre className="form__draft">{draft}</pre>
                  <button className="btn btn--secondary" type="button" onClick={copyDraft}>
                    Copy details
                  </button>
                  <p role="status">{copied}</p>
                </div>
              )}

              <noscript>
                <p>
                  This form needs JavaScript. Call {business.phones[0].label} or email{' '}
                  {business.email}.
                </p>
              </noscript>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
