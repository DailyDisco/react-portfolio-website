import PageSurface from '../PageSurface'
import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowDown, ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import './style.css'

function validateField(name, value) {
  const trimmed = value.trim()
  if (name === 'name') return trimmed ? '' : 'Please enter your name.'
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.'
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
      ? ''
      : 'Please enter a valid email address.'
  }
  if (name === 'message') return trimmed ? '' : 'Please enter a message.'
  return ''
}

const Contact = () => {
  const formReference = useRef(null)
  const submissionPending = useRef(false)
  const mounted = useRef(true)
  const copyTimer = useRef(null)
  const [status, setStatus] = useState('idle')
  const [copyStatus, setCopyStatus] = useState('idle')
  const [fieldErrors, setFieldErrors] = useState({
    name: '',
    email: '',
    message: '',
  })

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      if (copyTimer.current) clearTimeout(copyTimer.current)
    }
  }, [])

  const sendEmail = async (event) => {
    event.preventDefault()
    if (submissionPending.current) return

    const form = formReference.current
    for (const name of ['name', 'message']) {
      const field = form.elements.namedItem(name)
      field.setCustomValidity(
        field.value.trim() ? '' : 'Please complete this field.'
      )
    }
    const nextErrors = {
      name: validateField('name', form.elements.namedItem('name').value),
      email: validateField('email', form.elements.namedItem('email').value),
      message: validateField(
        'message',
        form.elements.namedItem('message').value
      ),
    }
    setFieldErrors(nextErrors)
    if (!form.reportValidity()) return
    if (nextErrors.name || nextErrors.email || nextErrors.message) return

    submissionPending.current = true
    setStatus('sending')
    const subject = form.elements.namedItem('subject')
    const originalSubject = subject.value
    if (!originalSubject.trim()) subject.value = 'Engineering opportunity'
    try {
      await emailjs.sendForm(
        'service_x9eyeta',
        'template_f4q0edh',
        form,
        'Gip3snFovpUWaqP6V'
      )
      if (mounted.current) {
        form.reset()
        setFieldErrors({ name: '', email: '', message: '' })
        setStatus('success')
        window.umami?.track?.('contact-submit')
      }
    } catch {
      if (mounted.current) {
        subject.value = originalSubject
        setStatus('error')
      }
    } finally {
      submissionPending.current = false
    }
  }

  const copyEmail = async () => {
    if (copyTimer.current) clearTimeout(copyTimer.current)
    setCopyStatus('copying')
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText('diegoespinowork@gmail.com')
      if (mounted.current) {
        setCopyStatus('success')
        copyTimer.current = setTimeout(() => {
          if (mounted.current) setCopyStatus('idle')
        }, 3500)
      }
    } catch {
      if (mounted.current) setCopyStatus('error')
    }
  }

  const clearValidation = (event) => {
    const { name } = event.target
    event.target.setCustomValidity('')
    if (name in fieldErrors && fieldErrors[name]) {
      setFieldErrors((current) => ({ ...current, [name]: '' }))
    }
  }

  const validateOnBlur = (event) => {
    const { name, value } = event.target
    if (!(name in fieldErrors)) return
    setFieldErrors((current) => ({
      ...current,
      [name]: validateField(name, value),
    }))
  }
  const isSending = status === 'sending'

  return (
    <PageSurface
      as="section"
      className="page-shell contact-page"
      aria-labelledby="contact-heading"
    >
      <header className="page-heading">
        <p className="eyebrow">Contact</p>
        <h1 id="contact-heading">Let’s talk.</h1>
        <p>
          Open to full-time senior, staff, and lead full-stack or AI
          infrastructure roles (Dallas-Fort Worth or remote). Tell me about your
          team, the product, and where you need technical ownership.
        </p>
      </header>
      <div className="contact-grid">
        <div className="contact-details">
          <h2>Email me directly</h2>
          <p className="contact-email">
            <a
              href="mailto:diegoespinowork@gmail.com"
              data-umami-event="email-click"
            >
              diegoespinowork
              <wbr />
              @gmail.com
            </a>
          </p>
          <div className="contact-quick-actions">
            <button
              className="text-link"
              type="button"
              onClick={copyEmail}
              disabled={copyStatus === 'copying'}
              data-umami-event="copy-email"
            >
              {copyStatus === 'success' ? (
                <Check size={17} aria-hidden="true" />
              ) : (
                <Copy size={17} aria-hidden="true" />
              )}
              Copy email
            </button>
            <a
              className="text-link"
              href={`${process.env.PUBLIC_URL || ''}/resume/Diego_Espino_Resume.pdf`}
              target="_blank"
              rel="noreferrer"
              data-umami-event="resume-click"
              data-umami-event-source="contact"
            >
              <ArrowDown size={17} aria-hidden="true" /> Download resume (PDF)
            </a>
            <a
              className="text-link"
              href={`${process.env.PUBLIC_URL || ''}/resume/Diego_Espino_Resume_Detailed.pdf`}
              target="_blank"
              rel="noreferrer"
              data-umami-event="resume-click"
              data-umami-event-source="contact-detailed"
            >
              <ArrowDown size={17} aria-hidden="true" /> Detailed resume (2-page
              PDF)
            </a>
          </div>
          <p
            className="copy-feedback"
            role="status"
            aria-label="Copy email status"
          >
            {copyStatus === 'success' && 'Email copied.'}
            {copyStatus === 'error' &&
              'Couldn’t copy automatically. Select and copy the email address above.'}
          </p>
          <p>
            Based in Dallas-Fort Worth. Available for remote work and local
            collaboration. I work in English and Spanish.
          </p>
          <div className="contact-social-links">
            <a
              className="button button-secondary"
              href="https://www.linkedin.com/in/developerdiego/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="button button-secondary"
              href="https://github.com/DailyDisco"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <form
          ref={formReference}
          className="contact-form"
          aria-label="Contact Diego"
          aria-describedby="contact-form-note"
          aria-busy={isSending}
          onSubmit={sendEmail}
        >
          <div className="contact-form-heading">
            <h2>Send a message</h2>
            <p id="contact-form-note">Name, email, and message are required.</p>
          </div>
          <div className="field-row">
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                required
                readOnly={isSending}
                aria-invalid={fieldErrors.name ? 'true' : undefined}
                aria-describedby={
                  fieldErrors.name ? 'contact-name-error' : undefined
                }
                onInput={clearValidation}
                onBlur={validateOnBlur}
              />
              {fieldErrors.name && (
                <p id="contact-name-error" className="field-error">
                  {fieldErrors.name}
                </p>
              )}
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
                readOnly={isSending}
                aria-invalid={fieldErrors.email ? 'true' : undefined}
                aria-describedby={
                  fieldErrors.email ? 'contact-email-error' : undefined
                }
                onInput={clearValidation}
                onBlur={validateOnBlur}
              />
              {fieldErrors.email && (
                <p id="contact-email-error" className="field-error">
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="contact-subject">
              Subject <span className="optional-label">(optional)</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Senior / Lead Full-Stack role"
              readOnly={isSending}
              onInput={clearValidation}
            />
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="4"
              placeholder="Tell me about the team, scope, or timeline."
              required
              readOnly={isSending}
              aria-invalid={fieldErrors.message ? 'true' : undefined}
              aria-describedby={
                fieldErrors.message ? 'contact-message-error' : undefined
              }
              onInput={clearValidation}
              onBlur={validateOnBlur}
            />
            {fieldErrors.message && (
              <p id="contact-message-error" className="field-error">
                {fieldErrors.message}
              </p>
            )}
          </div>
          <button className="button" type="submit" disabled={isSending}>
            {isSending ? 'Sending…' : 'Send message'}
            <Send size={18} strokeWidth={1.7} aria-hidden="true" />
          </button>
          <div role="status" aria-label="Message status" aria-live="polite">
            {status === 'success' && (
              <p className="status-panel">
                Your message was sent. Thanks for reaching out.
              </p>
            )}
          </div>
          {status === 'error' && (
            <p className="status-panel error" role="alert">
              Your message could not be sent. Your details are still here. Try
              again, or email me directly.
            </p>
          )}
        </form>
      </div>
    </PageSurface>
  )
}

export default Contact
