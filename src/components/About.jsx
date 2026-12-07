import { Check } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function About() {
  const { locale, messages } = useLanguage()
  const { about: a } = messages
  const isRtl = locale === 'ar'

  const textInset = isRtl
    ? 'lg:ps-[calc(100%*7/12+1.5rem)]'
    : 'lg:pe-[calc(100%*7/12+1.5rem)]'

  /** LTR: image in trailing columns (8–12) = sits on the right. RTL: leading columns (1–5) = image on inline-start / right. */
  const imageGrid = isRtl
    ? 'lg:col-span-5 lg:col-start-1'
    : 'lg:col-span-5 lg:col-start-8'

  /** RTL: end of leading column toward overlap; LTR cols 8–12 + justify-end = image anchored to viewport right */
  const imageJustify = 'justify-center lg:justify-end'

  const decoRing = isRtl
    ? 'max-lg:left-10 lg:left-[calc(100%*5/12+0.75rem)]'
    : 'max-lg:right-10 lg:right-[calc(100%*5/12+0.75rem)]'
  const decoSquare = isRtl ? 'bottom-10 left-10' : 'bottom-10 right-10'
  const decoTri = isRtl ? 'bottom-2 right-20 rotate-[90deg]' : 'bottom-2 left-20 -rotate-90'

  return (
    <section id="about" className="overflow-visible bg-white py-16 md:py-24">
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-x-0 lg:gap-y-0">
          <div
            className={`flex row-start-1 ${imageGrid} lg:row-start-1 lg:z-20 ${imageJustify}`}
          >
            <img
              src="/aboutImage.svg"
              alt={a.imageAlt}
              className="h-[360px] w-full max-w-[280px] rounded-[2rem] object-cover shadow-2xl sm:h-[400px] sm:max-w-[300px] md:h-[440px] md:max-w-[320px] lg:h-[500px] lg:max-w-[360px] xl:h-[520px] xl:max-w-[400px]"
            />
          </div>

          <div
            className={`relative min-w-0 overflow-hidden rounded-[2.5rem] bg-[#de6b5f] px-8 py-12 md:px-12 md:py-14 lg:col-span-12 lg:col-start-1 lg:row-start-1 lg:z-10 lg:py-16 ${
              isRtl ? 'lg:ps-0 lg:pe-10 xl:pe-14' : 'lg:pe-0 lg:ps-10 xl:ps-14'
            }`}
          >
            <div
              className={`pointer-events-none absolute top-10 h-20 w-20 rounded-full border border-white/30 ${decoRing}`}
            />
            <div
              className={`pointer-events-none absolute h-24 w-24 rotate-12 rounded-2xl border border-white/20 ${decoSquare}`}
            />
            <svg
              className={`pointer-events-none absolute bottom-2 h-[56px] w-[72px] origin-center text-[#f59e0b]/60 opacity-70 ${decoTri}`}
              viewBox="0 0 72 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M36 52 66 10H6L36 52z"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinejoin="round"
              />
            </svg>

            <div dir={isRtl ? 'rtl' : 'ltr'} className={`relative z-10 text-start ${textInset}`}>
              <h2 className="text-4xl font-semibold md:text-5xl">
                <span className="text-[#FAFAF7]">{a.titlePart1}</span>{' '}
                <span className="text-[#FFDE86]">{a.titlePart2}</span>
              </h2>

              <p className="mt-8 text-xl leading-relaxed text-[#FAFAF7]">{a.intro}</p>

              <ul className="mt-10 flex w-full flex-col items-start gap-6">
                {a.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-start gap-4 text-xl font-light text-[#FAFAF7]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#fde68a]">
                      <Check className="h-5 w-5 text-[#fde68a]" />
                    </span>
                    <span className="min-w-0 text-start">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
