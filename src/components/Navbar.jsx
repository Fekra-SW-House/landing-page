import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinkIds } from '../data/content.js'
import { useLanguage } from '../context/LanguageContext.jsx'

function scrollToId(id) {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { locale, setLocale, messages, t } = useLanguage()

  const navLabels = messages.nav

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-[#FAFAF7]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => scrollToId('home')}
          className="flex shrink-0 items-center gap-3 text-start transition-opacity hover:opacity-90"
        >
          <img
            src={encodeURI('/Logo Horizontal Light@0.5x 1.svg')}
            alt=""
            className="w-30 h-15 hover:cursor-pointer"
          />
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinkIds.map(({ id }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToId(id)}
              className={`rounded-full px-3 py-2 text-lg font-light transition-colors hover:cursor-pointer hover:text-[#ef6b5b] ${
                id === 'home' ? 'text-[#ef6b5b]' : 'text-[#040303]'
              }`}
            >
              {navLabels[id]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center rounded-xl border border-neutral-200 bg-white p-0.5 text-sm">
            <button
              type="button"
              onClick={() => setLocale('ar')}
              className={`rounded-lg px-2.5 py-1.5 font-light transition-colors sm:px-3 ${
                locale === 'ar' ? 'bg-neutral-100 text-[#040303]' : 'text-neutral-600 hover:text-[#040303]'
              }`}
              aria-pressed={locale === 'ar'}
              aria-label={t('langSwitcher.switchToArabic')}
            >
              {messages.langSwitcher.arabic}
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`rounded-lg px-2.5 py-1.5 font-light transition-colors sm:px-3 ${
                locale === 'en' ? 'bg-neutral-100 text-[#040303]' : 'text-neutral-600 hover:text-[#040303]'
              }`}
              aria-pressed={locale === 'en'}
              aria-label={t('langSwitcher.switchToEnglish')}
            >
              {messages.langSwitcher.english}
            </button>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white lg:hidden"
            aria-label={open ? t('navAria.closeMenu') : t('navAria.openMenu')}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-neutral-100 bg-[#FAFAF7] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinkIds.map(({ id }) => (
              <button
                key={id}
                type="button"
                className="rounded-xl px-3 py-3 text-start text-base font-bold text-neutral-800 hover:bg-white"
                onClick={() => {
                  scrollToId(id)
                  setOpen(false)
                }}
              >
                {navLabels[id]}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
