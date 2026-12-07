import { useLanguage } from '../context/LanguageContext.jsx'

/** Paste your LinkedIn company or showcase page URL here */
const LINKEDIN_URL = 'https://www.linkedin.com/company/fekra-software-house'

function IconLinkedIn(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className} aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export default function Footer() {
  const { messages } = useLanguage()

  return (
    <footer className="bg-black py-14 text-white md:py-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
        <div className="flex flex-col items-center gap-2">
          <img
            src={encodeURI('/Logo Horizontal Overlay Dark@2x 1.svg')}
            alt=""
            className="w-30 h-15 hover:cursor-pointer"
          />
        </div>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A66C2] text-white transition-transform hover:scale-110"
          >
            <IconLinkedIn className="h-5 w-5" />
          </a>
        </div>

        <p className="mt-8 text-sm text-white/50">{messages.footer.copyright}</p>
      </div>
    </footer>
  )
}
