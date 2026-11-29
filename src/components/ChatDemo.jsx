import { useEffect, useState } from 'react'
const script = [
  { from: 'user', text: 'Hi, I want to know more about your AI services.' },
  { from: 'bot', text: 'Welcome to Shift AI! We provide AI automation and digital transformation solutions.' },
  { from: 'user', text: 'How can I contact your team?' },
  { from: 'bot', text: 'You can contact us using our contact form or email. Our team will get back to you shortly.' },
];

export default function ChatDemo() {
  const [n, setN] = useState(1)
  useEffect(() => {
    const t = setInterval(() => setN((c) => (c >= script.length + 2 ? 1 : c + 1)), 1800)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="float mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-brand/20">
      <div className="flex items-center gap-3 bg-ai px-4 py-3 text-white">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20"><i className="fa-solid fa-robot" aria-hidden="true" /></span>
        <div><p className="font-semibold leading-tight">Shift AI Assistant</p><p className="flex items-center gap-1.5 text-xs text-white/80"><i className="fa-solid fa-circle text-[7px] text-[#25d366]" aria-hidden="true" />Online</p></div>
      </div>
      <div className="flex min-h-72 flex-col gap-3 p-4">
        {script.slice(0, n).map((m, i) => (
          <p key={i} className={`pop max-w-[85%] rounded-2xl px-4 py-2 text-sm ${m.from === 'user' ? 'self-end bg-bot text-[#0b3d1a]' : 'self-start border border-line bg-bg'}`}>{m.text}</p>
        ))}
        {n <= script.length && script[n - 1]?.from === 'user' && <span className="self-start text-xs text-muted">typing…</span>}
      </div>
    </div>
  )
}
