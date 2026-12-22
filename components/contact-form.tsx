'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface ContactFormProps {
  title?: string
  description?: string
  /** background colour of the band */
  field?: string
}

function ContactFormComponent({
  title = 'Let’s make something',
  description = 'Tell me what you have in mind and when you need it.',
  field = '#ffd42e',
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
    consent: false,
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target
    const { name, value } = target

    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: target.checked }))
      return
    }

    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.error ?? 'Something went wrong. Please try again.')
      }

      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '', website: '', consent: false })

      // Reset success message after 8 seconds
      setTimeout(() => setSubmitted(false), 8000)
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Failed to send your message.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="page-gutter scroll-mt-16 py-16 sm:py-24" style={{ backgroundColor: field }}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">{title}</h2>
          <p className="mt-5 max-w-[30rem] text-lg leading-relaxed sm:text-xl">{description}</p>
          <a
            href="mailto:elias.zuniga.bils@gmail.com"
            className="mt-6 inline-flex min-h-11 items-center text-lg font-bold underline decoration-2 underline-offset-4 [overflow-wrap:anywhere]"
          >
            elias.zuniga.bils@gmail.com
          </a>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              type="text"
              id="website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* Name and Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block mb-2 font-semibold">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                maxLength={100}
                autoComplete="name"
                className="field"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-2 font-semibold">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                maxLength={254}
                autoComplete="email"
                className="field"
                placeholder="your@email.com"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="block mb-2 font-semibold">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              maxLength={160}
              className="field"
              placeholder="Project inquiry"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block mb-2 font-semibold">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              maxLength={4000}
              rows={5}
              className="field resize-none"
              placeholder="Tell me about your project..."
            />
          </div>

          <label className="flex items-start gap-3 text-left leading-relaxed">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              required
              className="mt-0.5 size-5 shrink-0 accent-foreground"
            />
            <span>
              I agree that my information will be used to respond to this inquiry, as described in the{' '}
              <Link href="/privacy" className="font-semibold underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || submitted}
            className="button w-full disabled:opacity-70 sm:w-auto"
          >
            {isLoading ? 'Sending...' : submitted ? 'Message Sent!' : 'Send Message'}
          </button>

          {/* Success Message */}
          <SuccessMessage show={submitted} />
          <ErrorMessage message={error} />
        </motion.form>
      </div>
    </section>
  )
}

function SuccessMessage({ show }: { show: boolean }) {
  return (
    <div aria-live="polite">
      {show && (
        <p className="rounded-md bg-foreground p-4 font-semibold text-background">
          Thank you, your message has been received. I will get back to you soon.
        </p>
      )}
    </div>
  )
}

function ErrorMessage({ message }: { message: string | null }) {
  if (!message) return null

  return (
    <p role="alert" className="rounded-md bg-white p-4 font-semibold text-destructive">
      {message}
    </p>
  )
}

export const ContactForm = ContactFormComponent
export default ContactFormComponent
