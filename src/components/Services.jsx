import { useState } from 'react'
import { Check } from 'lucide-react'
import ServiceCard from './ui/ServiceCard.jsx'
import Button from './ui/Button.jsx'
import { innovationServiceIcons } from '../data/content.js'
import { useLanguage } from '../context/LanguageContext.jsx'

const INITIAL = 5

export default function Services() {
  const { messages } = useLanguage()
  const s = messages.servicesSection
  const items = messages.innovationServices
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? items : items.slice(0, INITIAL)
  const hiddenCount = Math.max(0, items.length - INITIAL)

  const cards = visible.map((item, i) => ({
    title: item.title,
    desc: item.desc,
    icon: innovationServiceIcons[i],
  }))

  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <p className="mb-10 text-center text-2xl font-bold md:text-4xl">
          <span className="text-[#040303]">{s.titleDark}</span>{' '}
          <span className="text-[#F57167]">{s.titleAccent}</span>
        </p>
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="flex h-full min-h-[20rem] w-full flex-col rounded-2xl border border-white/10 bg-white p-6 md:min-h-[22rem] md:p-8">
            <div className="mb-1 flex items-center gap-3">
              <div className="relative flex size-28 shrink-0 cursor-pointer items-center justify-center md:-start-5 md:size-32">
                <img
                  src={encodeURI('/servicesLogo.svg')}
                  alt=""
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            <h2 className="block text-start text-2xl font-bold leading-snug text-[#040303] md:text-3xl">
              {s.columnLead}{' '}
              <span className="block text-[#F57167]">{s.columnAccent}</span>
            </h2>
            <ul className="mt-8 w-full space-y-4 text-start">
              {s.columnBullets.map((item) => (
                <li key={item} className="flex w-full items-center justify-start gap-3 text-xl text-[#828181]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#F57167] bg-[#fff]">
                    <Check className="h-4 w-4 text-[#F57167]" strokeWidth={2} />
                  </span>
                  <span className="min-w-0 flex-1 text-start">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {cards.map((card) => (
            <ServiceCard
              key={card.title}
              title={card.title}
              desc={card.desc}
              icon={card.icon}
              variant="cream"
              collapsibleDesc
            />
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="mt-12 flex justify-center">
            <Button
              type="button"
              variant="dark"
              className="min-w-[200px] rounded-full px-8"
              onClick={() => setExpanded((e) => !e)}
            >
              {expanded ? s.hideAll : s.showAll}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
