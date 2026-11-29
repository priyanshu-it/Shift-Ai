import { useEffect, useState } from 'react'
import { EMAIL, PHONE } from '../config'
const links = ['Services', 'Pricing', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    links.forEach((l) => { const el = document.getElementById(l.toLowerCase()); el && io.observe(el) })
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); io.disconnect() }
  }, [])

  return (
    <>
      <div className="grad-bg text-xs sm:text-sm">
        {/* <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2">
          <a href={`mailto:${EMAIL}`} className="truncate hover:underline">✉ {EMAIL}</a>
          <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="whitespace-nowrap hover:underline">☎ {PHONE}</a>
        </div> */}
      </div>
      <header className={`sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur-lg transition-shadow ${scrolled ? 'shadow-lg shadow-brand/10' : ''}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#home" className="flex items-center gap-2 text-xl font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-xl grad-bg">S</span> Shift AI
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            {links.map((l) => {
              const id = l.toLowerCase(), on = active === id
              return (
                <a key={l} href={`#${id}`} aria-current={on ? 'true' : undefined}
                  className={`relative py-1 font-medium transition after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:rounded after:bg-brand after:transition-transform hover:text-brand hover:after:scale-x-100 ${on ? 'text-brand after:scale-x-100' : 'text-muted after:scale-x-0'}`}>
                  {l}
                </a>
              )
            })}
          </nav>
          <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-line text-xl md:hidden">
            <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
          </button>
        </div>
        <div className={`grid transition-all duration-300 md:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <nav className="overflow-hidden" aria-label="Mobile">
            <div className="flex flex-col gap-1 border-t border-line px-5 py-3">
              {links.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-3 font-medium ${active === l.toLowerCase() ? 'bg-soft text-brand' : 'text-muted'}`}>{l}</a>
              ))}
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
