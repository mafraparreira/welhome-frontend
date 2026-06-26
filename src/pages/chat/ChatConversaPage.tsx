import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Paperclip, Send } from 'lucide-react'

type Side = 'sent' | 'received'

interface Message {
  id: string
  text: string
  time: string
  side: Side
}

const mockMessages: Message[] = [
  { id: '1', text: 'lorem ipsum dot sit amet', time: '11:10', side: 'sent' },
  { id: '2', text: 'resposta', time: '11:15', side: 'received' },
]

export default function ChatConversaPage() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [text, setText] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function sendMessage() {
    const trimmed = text.trim()
    if (!trimmed) return
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    setMessages(prev => [...prev, { id: String(Date.now()), text: trimmed, time, side: 'sent' }])
    setText('')
  }

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      {/* Sub-header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3 bg-white">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-[#e86f4b] cursor-pointer flex-shrink-0"
        >
          <ChevronLeft size={18} strokeWidth={2.5} />
          <span className="text-sm font-semibold">Voltar</span>
        </button>

        <div className="flex-1 text-center pr-12">
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-base font-bold text-[#142733]">Atendimento Welhome</span>
            <span className="w-2 h-2 rounded-full bg-[#16a34a] flex-shrink-0" />
          </div>
          <p className="text-xs text-[#6b7280]">Normalmente responde em minutos</p>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 pb-32 flex flex-col gap-3">
        {/* Date separator */}
        <div className="flex justify-center my-2">
          <span className="bg-[#f3f4f6] text-[#9ca3af] text-xs px-4 py-1.5 rounded-full">
            12 de junho de 2026
          </span>
        </div>

        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex ${msg.side === 'sent' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                msg.side === 'sent'
                  ? 'bg-[#e86f4b] rounded-br-sm'
                  : 'bg-[#f3f4f6] rounded-bl-sm'
              }`}
            >
              <p
                className={`text-sm leading-snug ${
                  msg.side === 'sent' ? 'text-white' : 'text-[#142733]'
                }`}
              >
                {msg.text}
              </p>
              <p
                className={`text-[10px] mt-1 text-right ${
                  msg.side === 'sent' ? 'text-white/70' : 'text-[#9ca3af]'
                }`}
              >
                {msg.time}
              </p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input bar — fixed above tab bar */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-[#e5e7eb] px-4 py-3 z-40">
        <div className="flex items-center gap-3">
          <button className="text-[#9ca3af] flex-shrink-0 cursor-pointer">
            <Paperclip size={20} />
          </button>

          <input
            type="text"
            placeholder="Digite sua mensagem..."
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            className="flex-1 h-11 bg-[#f3f4f6] rounded-full px-4 text-sm text-[#142733] placeholder-[#9ca3af] outline-none"
          />

          <button
            onClick={sendMessage}
            className="text-[#e86f4b] flex-shrink-0 cursor-pointer"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
