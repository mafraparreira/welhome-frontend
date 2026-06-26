import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  User, Building2, CreditCard, FileText, Settings, HelpCircle,
  ChevronRight, Download, LogOut, X, AlertTriangle, Trash2,
} from 'lucide-react'
import AppHeader from '../../components/shared/AppHeader'

// ─── Account Deletion Modal ───────────────────────────────────────────────────

type DeleteStep = 1 | 2 | 3

const REASONS = [
  'Não uso mais o aplicativo',
  'Encontrei uma alternativa melhor',
  'Problemas com privacidade',
  'Muitos e-mails ou notificações',
  'Outro motivo',
]

function StepIndicator({ current }: { current: DeleteStep }) {
  const steps = [
    { n: 1, label: 'Aviso' },
    { n: 2, label: 'Motivo' },
    { n: 3, label: 'Confirmação' },
  ]
  return (
    <div className="flex items-center justify-center gap-2 mb-5">
      {steps.map((s, i) => {
        const done = current > s.n
        const active = current === s.n
        return (
          <div key={s.n} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  done
                    ? 'bg-[#dc2626] text-white'
                    : active
                    ? 'bg-[#dc2626] text-white'
                    : 'bg-[#f3f4f6] text-[#9ca3af]'
                }`}
              >
                {done ? (
                  <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
                    <path d="M1 5.5L5 9.5L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : s.n}
              </div>
              <span className={`text-[10px] font-medium ${active ? 'text-[#dc2626]' : 'text-[#9ca3af]'}`}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-10 h-0.5 mb-4 ${done ? 'bg-[#dc2626]' : 'bg-[#e5e7eb]'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function DeleteAccountModal({ onClose, onDeleted }: { onClose: () => void; onDeleted: () => void }) {
  const [step, setStep] = useState<DeleteStep>(1)
  const [reason, setReason] = useState('')
  const [confirmText, setConfirmText] = useState('')
  const [loading, setLoading] = useState(false)

  function handleDelete() {
    if (confirmText !== 'DELETAR') return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onDeleted()
    }, 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ maxWidth: 430, margin: '0 auto' }}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-3xl overflow-hidden shadow-xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-1">
          <span />
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] cursor-pointer">
            <X size={18} className="text-[#6b7280]" />
          </button>
        </div>

        <div className="px-5 pb-6">
          <StepIndicator current={step} />

          {step === 1 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle size={18} className="text-[#dc2626]" />
                <h3 className="text-base font-bold text-[#142733]">Antes de continuar</h3>
              </div>

              <div className="bg-[#fef2f2] border border-[#fecaca] rounded-2xl p-4">
                <p className="text-sm font-bold text-[#142733] mb-2">O que acontece ao deletar:</p>
                <ul className="flex flex-col gap-1.5">
                  {[
                    'Seu acesso ao Welhome é cancelado imediatamente',
                    'Seus dados serão processados conforme nossa política de privacidade',
                    'Não será possível recuperar a conta depois',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#dc2626] text-sm mt-0.5">•</span>
                      <span className="text-sm text-[#374151]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#f9fafb] rounded-2xl p-4">
                <p className="text-sm font-bold text-[#142733] mb-1">Prefere só fazer uma pausa?</p>
                <p className="text-xs text-[#e86f4b]">
                  Você pode simplesmente sair da conta e voltar quando quiser, sem perder nada.
                </p>
              </div>

              <div className="flex gap-3 mt-2">
                <button onClick={onClose} className="flex-1 h-12 rounded-xl border border-[#e5e7eb] text-[#374151] font-semibold text-sm cursor-pointer">
                  Cancelar
                </button>
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 h-12 rounded-xl bg-[#dc2626] text-white font-semibold text-sm flex items-center justify-center gap-1 cursor-pointer"
                >
                  Quero deletar <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <h3 className="text-base font-bold text-[#142733]">Por que está saindo?</h3>
              <div className="flex flex-col gap-2">
                {REASONS.map(r => (
                  <button
                    key={r}
                    onClick={() => setReason(r)}
                    className={`w-full py-3 px-4 rounded-xl border text-sm font-medium text-left cursor-pointer transition-colors ${
                      reason === r
                        ? 'border-[#dc2626] bg-[#fef2f2] text-[#dc2626]'
                        : 'border-[#e5e7eb] text-[#374151]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 mt-2">
                <button onClick={() => setStep(1)} className="flex-1 h-12 rounded-xl border border-[#e5e7eb] text-[#374151] font-semibold text-sm cursor-pointer">
                  Voltar
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!reason}
                  className="flex-1 h-12 rounded-xl bg-[#fecaca] text-[#dc2626] font-semibold text-sm flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  Continuar <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <Trash2 size={18} className="text-[#dc2626]" />
                <h3 className="text-base font-bold text-[#142733]">Confirme a exclusão</h3>
              </div>

              <div className="bg-[#dc2626] text-white text-sm font-medium px-4 py-3 rounded-xl text-center">
                Esta é sua última chance. Esta ação é irreversível.
              </div>

              <div>
                <p className="text-sm text-[#374151] mb-2">
                  Digite <span className="font-bold">DELETAR</span> para confirmar:
                </p>
                <input
                  type="text"
                  placeholder="DELETAR"
                  value={confirmText}
                  onChange={e => setConfirmText(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#142733] placeholder-[#d1d5db] outline-none focus:border-[#dc2626] tracking-widest font-bold"
                />
              </div>

              <div className="flex gap-3 mt-1">
                <button onClick={() => setStep(2)} className="flex-1 h-12 rounded-xl border border-[#e5e7eb] text-[#374151] font-semibold text-sm cursor-pointer">
                  Voltar
                </button>
                <button
                  onClick={handleDelete}
                  disabled={confirmText !== 'DELETAR' || loading}
                  className="flex-1 h-12 rounded-xl bg-[#fecaca] text-[#dc2626] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-[#dc2626] border-t-transparent rounded-full animate-spin" />
                  ) : (
                    'Deletar conta'
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Menu items ───────────────────────────────────────────────────────────────

const menuItems = [
  { icon: User, title: 'Informações pessoais', subtitle: 'Dados de perfil e contato', path: '/app/conta/info', accent: false },
  { icon: Building2, title: 'Minhas propriedades', subtitle: 'Gerencie seus imóveis', path: '/app/inicio', accent: false },
  { icon: CreditCard, title: 'Dados bancários', subtitle: 'Gerencie suas contas para repasse', path: '/app/conta/bancario', accent: false },
  { icon: FileText, title: 'Termo assinado', subtitle: 'Baixar termo de uso assinado', path: null, download: true, accent: true },
  { icon: Settings, title: 'Configurações', subtitle: 'Preferências e notificações', path: '/app/conta/configuracoes', accent: false },
  { icon: HelpCircle, title: 'Central de ajuda', subtitle: 'Tire suas dúvidas e encontre suporte', path: '/app/chat', accent: false },
]

// ─── Main page ────────────────────────────────────────────────────────────────

export default function ContaPage() {
  const navigate = useNavigate()
  const [showDelete, setShowDelete] = useState(false)

  function handleLogout() {
    navigate('/login')
  }

  function handleDeleted() {
    setShowDelete(false)
    navigate('/login')
  }

  return (
    <div className="flex flex-col min-h-dvh">
      <AppHeader showLogo />

      <div className="flex flex-col px-4 py-5 gap-5">
        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold text-[#142733]">Minha Conta</h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Gerencie suas informações e configurações
          </p>
        </div>

        {/* Menu */}
        <div className="flex flex-col divide-y divide-[#f3f4f6]">
          {menuItems.map(item => (
            <button
              key={item.title}
              onClick={() => item.path && navigate(item.path)}
              className="flex items-center gap-4 py-4 cursor-pointer text-left w-full"
            >
              <item.icon
                size={20}
                className={item.accent ? 'text-[#e86f4b]' : 'text-[#6b7280]'}
              />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold ${item.accent ? 'text-[#e86f4b]' : 'text-[#142733]'}`}>
                  {item.title}
                </p>
                <p className="text-xs text-[#6b7280] mt-0.5">{item.subtitle}</p>
              </div>
              {item.download ? (
                <Download size={20} className="text-[#e86f4b] flex-shrink-0" />
              ) : (
                <ChevronRight size={18} className="text-[#9ca3af] flex-shrink-0" />
              )}
            </button>
          ))}
        </div>

        {/* Logout */}
        <div className="bg-[#fff5f5] rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-[#e86f4b]">Sair da conta</p>
            <p className="text-xs text-[#6b7280]">Desconectar-se do aplicativo</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-[#dc2626] text-white text-sm font-semibold px-4 py-2 rounded-xl cursor-pointer"
          >
            <LogOut size={16} />
            Sair
          </button>
        </div>

        {/* Delete account */}
        <button
          onClick={() => setShowDelete(true)}
          className="text-center text-xs text-[#9ca3af] underline cursor-pointer py-2"
        >
          Excluir minha conta
        </button>
      </div>

      {showDelete && (
        <DeleteAccountModal
          onClose={() => setShowDelete(false)}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  )
}
