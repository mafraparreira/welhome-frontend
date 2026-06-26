import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, MessageSquare, Clock, Zap } from 'lucide-react'
import AppHeader from '../../components/shared/AppHeader'

const mockConversations = [
  { id: '1', title: 'Problema com fechadura',  lastMessage: 'sem conversação', time: '4h',  status: 'Alerta' },
  { id: '2', title: 'Dúvida sobre repasse',    lastMessage: 'sem conversação', time: '1d',  status: 'Alerta' },
  { id: '3', title: 'Check-in antecipado',     lastMessage: 'sem conversação', time: '5d',  status: 'Encerrada' },
]

export default function ChatPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<'alertas' | 'encerradas'>('alertas')

  const alertas    = mockConversations.filter(c => c.status === 'Alerta')
  const encerradas = mockConversations.filter(c => c.status === 'Encerrada')
  const displayed  = tab === 'alertas' ? alertas : encerradas

  return (
    <div className="flex flex-col min-h-dvh">
      <AppHeader showLogo />

      <div className="flex flex-col gap-4 px-4 py-5">
        {/* Título */}
        <div>
          <h1 className="text-2xl font-bold text-[#142733]">Central de Ajuda</h1>
          <p className="text-sm text-[#6b7280] mt-1">Suas conversas com o atendimento Welhome</p>
        </div>

        {/* Nova conversa */}
        <button
          onClick={() => navigate('/app/chat/nova')}
          className="w-full flex items-center gap-3 p-4 border border-[#e86f4b] rounded-2xl cursor-pointer bg-white"
        >
          <div className="w-9 h-9 rounded-full bg-[#e86f4b] flex items-center justify-center flex-shrink-0">
            <Plus size={18} className="text-white" />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-[#142733]">Nova conversa</p>
            <p className="text-xs text-[#6b7280]">Inicie um novo atendimento</p>
          </div>
        </button>

        {/* Emergência */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#fdf3ef] border border-[#f5c4b3] rounded-2xl">
          <Zap size={15} className="text-[#e86f4b] flex-shrink-0" />
          <p className="text-sm text-[#e86f4b]">
            <span className="font-bold">Emergência?</span> Ligue{' '}
            <span className="font-bold">11 3338-5463</span>
          </p>
        </div>

        {/* Tabs */}
        <div className="flex bg-[#f3f4f6] p-1 rounded-xl gap-1">
          {(['alertas', 'encerradas'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                tab === t ? 'bg-white text-[#142733] shadow-sm' : 'text-[#9ca3af]'
              }`}
            >
              {t === 'alertas' ? 'Alertas' : 'Encerradas'}
              {t === 'alertas' && alertas.length > 0 && (
                <span className="bg-[#e86f4b] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {alertas.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Lista */}
        <div className="flex flex-col gap-2">
          {displayed.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12">
              <MessageSquare size={40} className="text-[#e5e7eb]" />
              <p className="text-sm text-[#6b7280]">Nenhuma conversa</p>
            </div>
          ) : (
            displayed.map(conv => (
              <button
                key={conv.id}
                onClick={() => navigate(`/app/chat/${conv.id}`)}
                className="flex items-center gap-3 p-4 bg-[#f9fafb] rounded-2xl cursor-pointer text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-[#fdf3ef] flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={18} className="text-[#e86f4b]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#142733] truncate">{conv.title}</p>
                  <p className="text-xs text-[#6b7280]">{conv.lastMessage}</p>
                </div>
                <span className="flex items-center gap-1 text-[10px] text-[#9ca3af] flex-shrink-0">
                  <Clock size={10} /> {conv.time}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
