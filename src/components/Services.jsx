import SectionTitle from './SectionTitle'
const services = [
  { icon: '@', title: 'AI Chatbot Development', items: ['Intelligent AI-powered chatbot', 'Automated customer responses', '24/7 customer support', 'Business-specific chatbot training'] },
  { icon: '💬', title: 'WhatsApp Integration', items: ['WhatsApp Business integration', 'Automated customer messaging', 'Instant customer responses', 'Lead generation and communication'] },
  { icon: '⚙️', title: 'Custom AI Solutions', items: ['Custom chatbot development', 'Business workflow automation', 'API integration', 'Personalized AI solutions'] },
]
export default function Services() {
  return (
    <section id="services" className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Our Services" text="Everything you need to automate conversations and grow." />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="card p-7">
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl grad-bg text-2xl">{s.icon}</div>
              <h3 className="mb-4 text-xl font-semibold">{s.title}</h3>
              <ul className="space-y-2 text-muted">
                {s.items.map((i) => <li key={i} className="flex gap-2"><span className="text-brand2">✓</span>{i}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
