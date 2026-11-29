import ChatDemo from './ChatDemo'
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-20 pt-14 md:pt-24">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-brand2/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Transform Your Business with <span className="grad-text"><br /> AI-Powered Chatbots</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Automate customer conversations, integrate WhatsApp, and grow your business with intelligent AI chatbot solutions.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-grad"><i className="fa-solid fa-arrow-right" aria-hidden="true" />Get Started</a>
            <a href="#pricing" className="btn-ghost"><i className="fa-solid fa-tag" aria-hidden="true" />View Pricing</a>
          </div>
        </div>
        <div className="sm:display-none hidden md:block">
          <ChatDemo />
        </div>
      </div>
    </section>
  )
}
