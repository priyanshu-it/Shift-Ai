import SectionTitle from './SectionTitle'
const plans = [
  { name: 'Basic Plan', price: '4,999', cta: 'Get Basic Plan', items: ['Basic AI chatbot development', 'Standard chatbot interface', 'Basic question-and-answer functionality', 'Basic setup and configuration'], no: ['No hosting included', 'Customer provides hosting'] },
  { name: 'Professional Plan', price: '7,999', cta: 'Get Professional Plan', featured: true, items: ['AI chatbot development', 'WhatsApp integration', 'Chatbot hosting included', 'Automated responses', 'Custom chatbot interface', 'Basic setup and configuration'] },
  { name: 'Custom Plan', price: '11,999', cta: 'Get Custom Plan', items: ['Fully customized AI chatbot', 'WhatsApp integration', 'Hosting included', 'Advanced AI functionality', 'Custom UI/UX design', 'API integration', 'Business-specific automation', 'Personalized support'] },
]
export default function Pricing({ onSelect }) {
  return (
    <section id="pricing" className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Pricing Plans" text="One-time pricing. Choose the package that fits your business." />
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <article key={p.name} className={`card relative flex flex-col p-8 ${p.featured ? 'border-brand! lg:-translate-y-3' : ''}`}>
              {p.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full grad-bg px-4 py-1 text-xs font-semibold">Most popular</span>}
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="my-4 text-5xl font-extrabold"><span className="grad-text">₹{p.price}</span></p>
              <ul className="mb-8 flex-1 space-y-3 text-muted">
                {p.items.map((i) => <li key={i} className="flex items-start gap-2"><i className="fa-solid fa-circle-check mt-1 shrink-0 text-brand2" aria-hidden="true" /><span>{i}</span></li>)}
                {p.no?.map((i) => <li key={i} className="flex items-start gap-2 text-muted"><i className="fa-solid fa-circle-xmark mt-1 shrink-0 text-red-500" aria-hidden="true" /><span>{i}</span></li>)}
              </ul>
              <a href="#contact" onClick={() => onSelect(p.name)} className={p.featured ? 'btn-grad' : 'btn-ghost'}>{p.cta}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
