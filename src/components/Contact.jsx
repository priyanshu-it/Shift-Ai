import { useEffect, useState } from 'react'
import SectionTitle from './SectionTitle'
import { FEEDBACK, waLink } from '../config'

const initialForm = { name: '', email: '', phone: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Enter your name.'
  if (form.name.trim().length > 200) errors.name = 'Name must be 200 characters or fewer.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Enter a valid email address.'
  if (form.email.trim().length > 254) errors.email = 'Email must be 254 characters or fewer.'

  const digits = form.phone.replace(/\D/g, '')
  if (!/^\+?[\d\s().-]+$/.test(form.phone.trim()) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number (10–15 digits).'
  }
  if (form.phone.trim().length > 30) errors.phone = 'Phone number must be 30 characters or fewer.'
  if (!form.message.trim()) errors.message = 'Enter a message.'
  if (form.message.trim().length > 5000) errors.message = 'Message must be 5000 characters or fewer.'
  return errors
}

function ContactField({ name, label, type = 'text', area = false, value, error, onChange, maxLength }) {
  const Tag = area ? 'textarea' : 'input'
  return (
    <label className="block" htmlFor={name}>
      <span className="mb-1 block text-sm text-muted">{label}</span>
      <Tag
        id={name}
        name={name}
        className="field"
        type={area ? undefined : type}
        rows={area ? 5 : undefined}
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && <span id={`${name}-error`} className="mt-1 block text-sm text-red-500">{error}</span>}
    </label>
  )
}

export default function Contact({ plan }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  useEffect(() => {
    if (plan) setForm((current) => ({ ...current, message: `Hi Shift AI, I'm interested in the ${plan}.` }))
  }, [plan])

  const change = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setFeedback(null)
  }

  const submit = async (event) => {
    event.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    setFeedback(null)
    if (Object.keys(validationErrors).length) return

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json()

      if (!response.ok) {
        setErrors(result.errors || {})
        throw new Error(result.message || 'Your message could not be submitted. Please try again.')
      }

      setForm(initialForm)
      setErrors({})
      setFeedback({ type: 'success', message: result.message || 'Thanks! Your message has been sent.' })
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'Your message could not be submitted. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Let's Build Your AI Solution" text="Tell us about your business and we'll reply within 24 hours." />
        <div className="grid gap-8 lg:grid-cols-1">
          <div className="w-full rounded-[20px] bg-gradient-to-r from-[#5545f5] to-[#392bd5] px-8 py-12 lg:px-12">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <h2 className="text-xl font-bold text-white">
                Ready to shift to AI?
                <p className="mt-2 text-base font-normal text-white/90">
                  Talk to us today and get your chatbot live fast.
                </p>
              </h2>

              <div className="flex flex-col gap-3 text-base font-normal text-white">
                <span className="text-white/90">Customer Feedback:</span>
                <p className="text-white/90">{FEEDBACK}</p>
              </div>

              <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Contact us on WhatsApp"
                className="group inline-flex items-center justify-center
                  w-16 h-16 rounded-full bg-[#25D366] text-white
                  hover:bg-[#1ebe5d] hover:scale-110
                  hover:shadow-[0_0_20px_#25D366]
                  transition-all duration-300 ease-in-out"
              >
                <i className="fa-brands fa-whatsapp text-4xl group-hover:hidden" aria-hidden="true" />
              </a>
            </div>
          </div>

          <span className="text-center text-sm text-muted">
            Or fill out the form below and we'll get back to you within 24 hours.
          </span>

          <form onSubmit={submit} noValidate className="card space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <ContactField name="name" label="Name" maxLength={200} value={form.name} error={errors.name} onChange={change} />
              <ContactField name="email" label="Email" type="email" maxLength={254} value={form.email} error={errors.email} onChange={change} />
            </div>
            <ContactField name="phone" label="Phone" type="tel" maxLength={30} value={form.phone} error={errors.phone} onChange={change} />
            <ContactField name="message" label="Message" area maxLength={5000} value={form.message} error={errors.message} onChange={change} />
            <button className="btn-grad w-full disabled:cursor-wait disabled:opacity-60" type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <><i className="fa-solid fa-spinner fa-spin" aria-hidden="true" />Sending...</>
              ) : (
                <><i className="fa-solid fa-paper-plane" aria-hidden="true" />Send message</>
              )}
            </button>
            {feedback && (
              <p
                role={feedback.type === 'error' ? 'alert' : 'status'}
                className={`text-center text-sm ${feedback.type === 'error' ? 'text-red-600' : 'text-emerald-600'}`}
              >
                {feedback.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}