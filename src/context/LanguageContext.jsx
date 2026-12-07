import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import ar from '../locales/ar.js'
import en from '../locales/en.js'
import { applySocialMeta } from '../utils/metaTags.js'

const STORAGE_KEY = 'fekra-lang'

const bundles = { ar, en }

function getByPath(obj, path) {
  if (!path) return undefined
  const parts = path.split('.')
  let cur = obj
  for (const p of parts) {
    if (cur == null) return undefined
    cur = cur[p]
  }
  return cur
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(() => {
    if (typeof window === 'undefined') return 'ar'
    const params = new URLSearchParams(window.location.search)
    const q = params.get('lang')
    if (q === 'en' || q === 'ar') return q
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'ar') return stored
    return 'ar'
  })

  const setLocale = useCallback((next) => {
    const lang = next === 'en' ? 'en' : 'ar'
    setLocaleState(lang)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'ar'
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    const meta = bundles[locale]?.meta
    if (meta && typeof window !== 'undefined') {
      const absoluteImageUrl = `${window.location.origin}/og-image.png`
      applySocialMeta(meta, absoluteImageUrl, locale)
    }
  }, [locale])

  const messages = bundles[locale]

  const t = useCallback(
    (path) => {
      const v = getByPath(messages, path)
      return v !== undefined && v !== null ? v : path
    },
    [messages],
  )

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t,
      messages,
    }),
    [locale, setLocale, t, messages],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}
