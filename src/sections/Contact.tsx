
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import ReCAPTCHA from 'react-google-recaptcha'
import { ArrowUpRight, Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

const contactLinks = [
  {
    label: 'Email',
    value: 'idowujoshua241@gmail.com',
    href: 'mailto:idowujoshua241@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: 'github.com/AkinJosh8',
    href: 'https://github.com/AkinJosh8',
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/idowu-akinleye',
    href: 'https://www.linkedin.com/in/idowu-akinleye/',
    icon: FaLinkedinIn,
  },
]

function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const recaptchaRef = useRef<ReCAPTCHA>(null)

  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')

  const [captchaToken, setCaptchaToken] = useState<string | null>(null)

  const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY

  const handleCaptchaChange = (token: string | null) => {
    setCaptchaToken(token)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = formRef.current

    if (!form || status === 'sending') return

    // Honeypot: ignore submissions made by bots that fill this hidden field.
    const honeypot = form.elements.namedItem(
      'company_website',
    ) as HTMLInputElement | null

    if (honeypot?.value) return

    if (!captchaToken) {
      setStatus('error')
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey || !recaptchaSiteKey) {
      console.error('EmailJS or reCAPTCHA environment variables are missing.')
      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      // Collect form values and prepare the EmailJS template parameters.
      const templateParams = Object.fromEntries(
        new FormData(form).entries(),
      ) as Record<string, string>

      // Do not send the honeypot field to the email template.
      delete templateParams.company_website

      // EmailJS uses this property to verify the reCAPTCHA response.
      templateParams['g-recaptcha-response'] = captchaToken

      await emailjs.send(serviceId, templateId, templateParams, {
        publicKey,
        blockHeadless: true,
        limitRate: {
          id: 'portfolio-contact',
          throttle: 10000,
        },
      })

      form.reset()
      recaptchaRef.current?.reset()
      setCaptchaToken(null)
      setStatus('success')
    } catch (error) {
      console.error('EmailJS submission failed:', error)

      recaptchaRef.current?.reset()
      setCaptchaToken(null)
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border px-6 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Get In Touch
          </p>

          <h2
            id="contact-heading"
            className="font-heading text-3xl font-semibold tracking-tight md:text-5xl"
          >
            Let's work together<span className="text-accent">.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            Have a project in mind, an opportunity to discuss, or just want
            to connect? I'd be happy to hear from you.
          </p>
        </div>

        <div className="grid gap-16 md:grid-cols-2 md:gap-20">
          <div>
            <h3 className="font-heading text-xl font-semibold">
              Let's start a conversation.
            </h3>

            <p className="mt-4 max-w-md text-sm leading-7 text-muted">
              Whether you're looking to build a website, improve an existing
              interface or discuss a frontend opportunity, feel free to reach out.
            </p>

            <div className="mt-10 space-y-6">
              {contactLinks.map((link) => {
                const Icon = link.icon

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label === 'Email' ? undefined : '_blank'}
                    rel={
                      link.label === 'Email'
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-accent">
                      <Icon
                        size={18}
                        className="text-muted transition-colors group-hover:text-accent"
                      />
                    </div>

                    <div className="flex-1">
                      <p className="text-xs text-muted">{link.label}</p>
                      <p className="mt-1 text-sm font-medium">
                        {link.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </a>
                )
              })}
            </div>
          </div>

          <div className="border border-border bg-surface p-6 md:p-8">
            <h3 className="font-heading text-xl font-semibold">
              Send me a message
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted">
              Tell me a little about what you have in mind.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >
              {/* Honeypot field for basic bot detection */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px]"
              >
                <label htmlFor="company_website">
                  Leave this field empty
                </label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Enter your name"
                  className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="Enter your email"
                  className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={120}
                  placeholder="What is this about?"
                  className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  maxLength={3000}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-none border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
                />
              </div>

              {/* Google reCAPTCHA verification */}
              <div className="space-y-3">
                <p className="text-sm font-medium">
                  Verify that you're human
                </p>

                {recaptchaSiteKey ? (
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={recaptchaSiteKey}
                    onChange={handleCaptchaChange}
                    onExpired={() => setCaptchaToken(null)}
                    onErrored={() => setCaptchaToken(null)}
                    theme="dark"
                  />
                ) : (
                  <p className="text-sm text-red-400">
                    CAPTCHA is not configured. Please try again later.
                  </p>
                )}
              </div>
              
              <button
                type="submit"
                disabled={status === 'sending' || !captchaToken}
                className="mx-auto inline-flex cursor-pointer items-center justify-center gap-2 bg-accent px-8 py-4 text-sm font-semibold text-background transition-colors hover:bg-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
                <ArrowUpRight size={17} />
              </button>

              <div
                role="status"
                aria-live="polite"
                className="text-sm"
              >
                {status === 'success' && (
                  <p className="text-green-500">
                    Your message has been sent successfully. Thank you for reaching out!
                  </p>
                )}

                {status === 'error' && (
                  <p className="text-red-400">
                    Something went wrong. Please try again or contact me directly by email.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact