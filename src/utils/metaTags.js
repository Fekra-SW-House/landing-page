function setOrCreateMeta(selector, create) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    create(el)
    document.head.appendChild(el)
  }
  return el
}

export function setMetaName(name, content) {
  const el = setOrCreateMeta(`meta[name="${name}"]`, (e) => e.setAttribute('name', name))
  el.setAttribute('content', content)
}

export function setMetaProperty(property, content) {
  const el = setOrCreateMeta(`meta[property="${property}"]`, (e) => e.setAttribute('property', property))
  el.setAttribute('content', content)
}

/**
 * @param {{ title: string, description: string, ogImageAlt?: string }} meta
 * @param {string} absoluteImageUrl Full URL to og-image (e.g. origin + '/og-image.png')
 * @param {'ar' | 'en'} locale
 */
export function applySocialMeta(meta, absoluteImageUrl, locale = 'ar') {
  const { title, description, ogImageAlt = '' } = meta

  document.title = title
  setMetaName('description', description)

  setMetaProperty('og:type', 'website')
  setMetaProperty('og:site_name', 'Fekra House')
  setMetaProperty('og:locale', locale === 'ar' ? 'ar_EG' : 'en_US')
  setMetaProperty('og:title', title)
  setMetaProperty('og:description', description)
  setMetaProperty('og:image', absoluteImageUrl)
  if (ogImageAlt) {
    setMetaProperty('og:image:alt', ogImageAlt)
  }

  setMetaName('twitter:card', 'summary_large_image')
  setMetaName('twitter:title', title)
  setMetaName('twitter:description', description)
  setMetaName('twitter:image', absoluteImageUrl)
}
