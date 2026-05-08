'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'

interface Field {
  name: string
  label: string
  type: string
  required: boolean
}

interface ContactFormProps {
  fields: Field[]
  submitLabel: string
  successMessage: string
  // [PLACEHOLDER: Replace with Formspree endpoint or backend URL]
  action?: string
}

export default function ContactForm({
  fields,
  submitLabel,
  successMessage,
}: ContactFormProps) {
  const [sent, setSent] = useState(false)
  const [values, setValues] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // [PLACEHOLDER: Replace this with a real form submission — Formspree, Netlify Forms, or your own endpoint]
    // Example with Formspree:
    //   await fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', body: JSON.stringify(values), headers: { 'Content-Type': 'application/json', Accept: 'application/json' } })
    await new Promise((r) => setTimeout(r, 600))

    setLoading(false)
    setSent(true)
  }

  const inputBase =
    'w-full bg-transparent border-b border-ec-border text-body text-charcoal placeholder:text-mid focus:border-charcoal focus:outline-none py-3 transition-colors duration-200'

  if (sent) {
    return (
      <div className="py-12 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border-2 border-amber mb-4">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="text-h4 font-bold text-charcoal">{successMessage}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="block text-small font-bold text-mid uppercase tracking-widest mb-2">
            {field.label}
            {field.required && <span className="text-amber ml-1">*</span>}
          </label>
          {field.type === 'textarea' ? (
            <textarea
              id={field.name}
              name={field.name}
              required={field.required}
              rows={5}
              value={values[field.name] ?? ''}
              onChange={handleChange}
              className={`${inputBase} resize-none`}
              placeholder={`Your ${field.label.toLowerCase()}…`}
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              required={field.required}
              value={values[field.name] ?? ''}
              onChange={handleChange}
              className={inputBase}
              placeholder={`Your ${field.label.toLowerCase()}…`}
            />
          )}
        </div>
      ))}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        showArrow
        disabled={loading}
        className="w-full sm:w-auto"
      >
        {loading ? 'Sending…' : submitLabel}
      </Button>
    </form>
  )
}
