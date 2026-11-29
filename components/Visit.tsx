'use client'

import { useRef, useState } from 'react'
import type { ChangeEvent, Dispatch, FormEvent, SetStateAction } from 'react'
import { business, quoteOptions } from './content'
import { Arrow } from './Icons'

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
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)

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
    else if (!/^[0-9+()\-\s]{6,}$/.test(values.phone.trim()))
      next.phone = 'Write the phone number with digits only.'

    setErrors(next)
    const count = Object.keys(next).length
    if (count) {
      setStatus(`${count} ${count === 1 ? 'field needs' : 'fields need'} a look.`)
      if (next.name) nameRef.current?.focus()
      else phoneRef.current?.focus()
      return
    }

    const subject = `Quote request: ${need || 'glass and aluminium'}`
    const body = [
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Needed: ${need || 'not chosen'}`,
      '',
      values.message || '',
    ].join('\n')

    setStatus('Opening your email app with these details.')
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
            <p className="quote__note">Four lines is enough. We reply by phone.</p>

            <form className="form" onSubmit={onSubmit} action={`mailto:${business.email}`} noValidate>
              <div className="form__row form__row--two">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    ref={nameRef}
                    type="text"
                    name="name"
                    autoComplete="name"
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
                  value={values.message}
                  onChange={set('message')}
                />
              </div>

              <div className="form__actions">
                <button className="btn btn--primary" type="submit">
                  Request a quote <Arrow />
                </button>
                <p className="form__status" role="status">
                  {status}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
