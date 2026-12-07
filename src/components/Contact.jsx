import { useState } from 'react'
import { MapPin, Mail, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

const CONTACT_EMAIL = 'awsabry@fekrahouse.org'

export default function Contact() {
  const { locale, messages } = useLanguage()
  const c = messages.contact
  const isRtl = locale === 'ar'
  const fieldDir = isRtl ? 'rtl' : 'ltr'

  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const fd = new FormData(e.target)
    const name = String(fd.get('name') ?? '').trim()
    const phone = String(fd.get('phone') ?? '').trim()
    const message = String(fd.get('message') ?? '').trim()
    const subject = encodeURIComponent(`Contact — ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\n\nMessage:\n${message}`,
    )
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
    window.setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-[#f9fafb] py-16 md:py-24">
      <div className="pointer-events-none absolute -end-16 -top-20 h-56 w-56 rounded-full bg-[#fde68a]/80" />
      <div className="pointer-events-none absolute start-8 top-12 h-24 w-24 rounded-full border-2 border-[#fbbf24]/60" />
      <div className="pointer-events-none absolute bottom-12 end-12 h-32 w-32 rounded-full border-2 border-neutral-400/40" />

      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
          <div className="grid gap-0 lg:grid-cols-12">
            <div className="bg-[#F57167] p-8 text-white md:p-10 lg:col-span-5 lg:rounded-s-3xl">
              <h2 className="text-start text-2xl font-medium text-[#FAFAF7] md:text-3xl">{c.titleSidebar}</h2>
              <ul className="mt-10 space-y-8 text-start">
                <li className="flex items-start justify-start gap-4">
                  <MapPin className="mt-1 h-6 w-6 shrink-0 opacity-95" aria-hidden />
                  <div>
                    <p className="font-light text-lg leading-relaxed">{c.address}</p>
                  </div>
                </li>
                <li className="flex items-start justify-start gap-4">
                  <Mail className="mt-1 h-6 w-6 shrink-0 opacity-95" aria-hidden />
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-light text-lg hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </li>
             
              </ul>
            </div>

            <div className="px-8 py-10 md:px-12 lg:col-span-7 lg:px-16">
              <h3 className="text-start text-2xl font-medium text-[#040303] md:text-3xl">{c.formTitle}</h3>
              <p className="mt-3 text-start text-[#828181] md:text-xl">{c.formSubtitle}</p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4 text-start">
                <label className="block">
                  <span className="sr-only">{c.srPhone}</span>
                  <span className="relative flex items-center">
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder={c.phonePlaceholder}
                      dir={fieldDir}
                      className="w-full rounded-xl bg-[#e5e7eb] px-4 py-3.5 text-start text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#f87171] rtl:pe-12"
                    />
                  </span>
                </label>
                <label className="block">
                  <span className="sr-only">{c.srName}</span>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder={c.namePlaceholder}
                    dir={fieldDir}
                    className="w-full rounded-xl bg-[#e5e7eb] px-4 py-3.5 text-start text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#f87171]"
                  />
                </label>
                <label className="block">
                  <span className="sr-only">{c.srMessage}</span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder={c.messagePlaceholder}
                    dir={fieldDir}
                    className="w-full resize-y rounded-xl bg-[#e5e7eb] px-4 py-3.5 text-start text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#f87171]"
                  />
                </label>
                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="rounded-xl bg-[#F57167] px-8 py-3.5 font-light text-lg text-[#FAFAF7] shadow-md transition-all hover:cursor-pointer hover:bg-red-500 hover:shadow-lg"
                  >
                    {sent ? c.sentThanks : c.submit}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
