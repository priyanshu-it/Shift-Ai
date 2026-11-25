import { useEffect, useState } from 'react'
const script = [
  { from: 'user', text: 'Hi! Do you have the blue sneakers in size 9?' },
  { from: 'bot', text: 'Yes, 4 pairs left. Want me to reserve one for you?' },
  { from: 'user', text: 'Please do. Can I pay on delivery?' },
  { from: 'bot', text: 'Done! Cash on delivery is available. Order confirmed on WhatsApp ✅' },
]

export default function ChatDemo() {
  const [n, setN] = useState(1)
  useEffect(() => {
    const t = setInterval(() => setN((c) => (c >= script.length + 2 ? 1 : c + 1)), 1800)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="float mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl shadow-brand/20">
      <div className="flex items-center gap-3 bg-[#128c7e] px-4 py-3 text-white">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20">@</span>
        <div><p className="font-semibold leading-tight">Shift AI Assistant</p><p className="text-xs text-white/80">● Online</p></div>
      </div>
      <div className="flex min-h-72 flex-col gap-3 p-4">
        {script.slice(0, n).map((m, i) => (
          <p key={i} className={`pop max-w-[85%] rounded-2xl px-4 py-2 text-sm ${m.from === 'user' ? 'self-end bg-[#d9fdd3] text-[#0b3d1a]' : 'self-start border border-line bg-bg'}`}>{m.text}</p>
        ))}
        {n <= script.length && script[n - 1]?.from === 'user' && <span className="self-start text-xs text-muted">typing…</span>}
      </div>
    </div>
  )
}
