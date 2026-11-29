import { EMAIL, PHONE, ADDRESS, SOCIALS, WEBSITE } from '../config'
export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface px-5 pt-14 pb-6">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-xl font-bold"><span className="grid h-9 w-9 place-items-center rounded-xl grad-bg">S</span> Shift AI</p>
          <p className="mt-3 text-sm text-muted">AI chatbot development, WhatsApp integration and custom automation for growing businesses, startups and enterprises.</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted">
            {['Home', 'Services', 'Pricing', 'Contact'].map((l) => <li key={l}><a className="hover:text-brand" href={`#${l.toLowerCase()}`}>{l}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Contact</h4>
          <p className="text-sm text-muted">
            Website: <a href={WEBSITE} target="_blank" rel="noreferrer" className="hover:text-brand">{WEBSITE}</a>
            <br />Email id: {EMAIL}
            <br />Phone: {PHONE}
            <br />Address: {ADDRESS}
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Follow us</h4>
          <div className="flex gap-2">
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} 
               className="grid h-10 w-10 place-items-center rounded-xl border border-line text-sm font-semibold text-muted transition hover:-translate-y-1 hover:grad-bg hover:text-brand"
              >
                <i className={`fa-brands ${s.icon ?? 'fa-link'} text-base`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-10 border-t border-line pt-5 text-center text-sm text-muted">© 2026 Shift AI. All Rights Reserved.</p>
    </footer>
  )
}
