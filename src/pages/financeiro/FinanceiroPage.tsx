import { useState } from 'react'
import { Calendar, TrendingUp, TrendingDown, ChevronDown, X, DollarSign, Moon, CreditCard, Clock, Building2 } from 'lucide-react'
import AppHeader from '../../components/shared/AppHeader'

const MONTHS_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]

const chartMonths = ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun']
const chartValues = [45000, 52000, 38000, 60000, 55000, 42000, 48000, 50000, 58000, 45000, 62000, 77000]
const maxVal = Math.max(...chartValues)

function formatCurrency(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

// ─── Ganhos por Mês ───────────────────────────────────────────────────────────

interface Reservation {
  property: string
  guest: string
  platform: string
  start: string
  end: string
  nights: number
  ref: string
  grossAmount: number
  platformFee: number
  netAmount: number
  welHomeFee: number
  ownerAmount: number
  paymentEst: string
}

const mockReservations: Reservation[] = [
  {
    property: 'Casa na praia com 6 quar...',
    guest: 'Augusto Silva',
    platform: 'Booking.com',
    start: '13/11/2025',
    end: '15/11/2025',
    nights: 2,
    ref: 'GY-RaSxg44q',
    grossAmount: 28077.30,
    platformFee: 4851.76,
    netAmount: 23225.54,
    welHomeFee: 835.54,
    ownerAmount: 22390.00,
    paymentEst: '13/12/2025',
  },
]

function GanhosModal({ onClose }: { onClose: () => void }) {
  const [selectedMonth, setSelectedMonth] = useState(11)
  const [selectedYear, setSelectedYear] = useState(2025)
  const [expanded, setExpanded] = useState<number | null>(null)

  const total = mockReservations.reduce((s, r) => s + r.ownerAmount, 0)

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ maxWidth: 430, margin: '0 auto' }}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-3xl flex flex-col max-h-[92dvh] min-h-[70dvh] animate-slide-up">
        <div className="flex items-start justify-between px-5 pt-5 pb-3">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-[#e86f4b]" />
            <div>
              <h2 className="text-base font-bold text-[#142733]">Ganhos por Mês</h2>
              <p className="text-xs text-[#6b7280]">Filtre e visualize seus ganhos mensais</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] cursor-pointer">
            <X size={18} className="text-[#6b7280]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6">
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <select
                value={selectedMonth}
                onChange={e => setSelectedMonth(Number(e.target.value))}
                className="w-full h-11 px-4 pr-8 rounded-xl border border-[#e86f4b] text-sm text-[#142733] outline-none appearance-none bg-white cursor-pointer font-medium"
              >
                {MONTHS_PT.map((m, i) => <option key={i} value={i}>{m}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7280] pointer-events-none" />
            </div>
            <div className="relative w-28">
              <select
                value={selectedYear}
                onChange={e => setSelectedYear(Number(e.target.value))}
                className="w-full h-11 px-4 pr-8 rounded-xl border border-[#e5e7eb] text-sm text-[#142733] outline-none appearance-none bg-white cursor-pointer font-medium"
              >
                {[2024, 2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7280] pointer-events-none" />
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-[#374151]">
              Total do período: <span className="text-[#e86f4b] font-bold">{formatCurrency(total)}</span>
            </p>
            <p className="text-xs text-[#6b7280] mt-0.5">{mockReservations.length} reserva(s) neste período</p>
          </div>

          <div className="flex flex-col gap-3">
            {mockReservations.map((r, i) => {
              const isOpen = expanded === i
              return (
                <div key={i} className="border border-[#f3f4f6] rounded-2xl overflow-hidden bg-[#f9fafb]">
                  <button onClick={() => setExpanded(isOpen ? null : i)} className="w-full p-4 text-left cursor-pointer">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#6b7280]">📋</span>
                        <span className="text-xs text-[#6b7280] truncate max-w-[160px]">{r.property}</span>
                      </div>
                      <span className="text-base font-bold text-[#e86f4b] flex-shrink-0">{formatCurrency(r.ownerAmount)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#142733]">{r.guest}</span>
                      <span className="bg-[#e5e7eb] text-[#374151] text-[10px] font-medium px-2 py-0.5 rounded-full">{r.platform}</span>
                    </div>
                    <p className="text-xs text-[#6b7280] mt-1">📅 {r.start} — {r.end}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp size={11} className="text-[#e86f4b]" />
                      <span className="text-xs text-[#6b7280]">Estimativa de pagamento: {r.paymentEst}</span>
                      <ChevronDown size={14} className={`ml-auto text-[#9ca3af] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#f3f4f6] px-4 py-4 bg-white flex flex-col gap-3">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                          <Moon size={13} className="text-[#9ca3af]" />
                          <span className="text-xs text-[#6b7280]">{r.nights} noites</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CreditCard size={13} className="text-[#9ca3af]" />
                          <span className="text-xs text-[#6b7280]">Ref: {r.ref}</span>
                        </div>
                      </div>
                      <div className="h-px bg-[#f3f4f6]" />
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#e86f4b] flex-shrink-0" />
                            <span className="text-sm text-[#e86f4b]">Valor Bruto</span>
                          </div>
                          <span className="text-sm font-semibold text-[#142733]">{formatCurrency(r.grossAmount)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <TrendingDown size={13} className="text-[#e86f4b] flex-shrink-0" />
                            <span className="text-sm text-[#e86f4b]">Taxa {r.platform}</span>
                          </div>
                          <span className="text-sm font-semibold text-[#374151]">- {formatCurrency(r.platformFee)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#e86f4b] flex-shrink-0" />
                            <span className="text-sm text-[#e86f4b]">Valor Líquido</span>
                          </div>
                          <span className="text-sm font-semibold text-[#142733]">{formatCurrency(r.netAmount)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <TrendingDown size={13} className="text-[#e86f4b] flex-shrink-0" />
                            <span className="text-sm text-[#e86f4b]">Taxa Welhome</span>
                          </div>
                          <span className="text-sm font-semibold text-[#374151]">- {formatCurrency(r.welHomeFee)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <DollarSign size={13} className="text-[#e86f4b] flex-shrink-0" />
                            <span className="text-sm font-semibold text-[#e86f4b]">Receita do Proprietário</span>
                          </div>
                          <span className="text-sm font-bold text-[#e86f4b]">{formatCurrency(r.ownerAmount)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Repasses Pendentes ───────────────────────────────────────────────────────

interface Repasse {
  propertyNum: string
  guest: string
  platform: string
  code: string
  start: string
  end: string
  grossAmount: number
  platformFee: number
  netAmount: number
  welHomeFee: number
  ownerAmount: number
}

const mockRepasses: Repasse[] = [
  {
    propertyNum: '555',
    guest: 'Italo Gustavo De Souza Silva',
    platform: 'airbnb',
    code: 'HMKFF84XRM',
    start: '19/06/2026',
    end: '21/06/2026',
    grossAmount: 880.00,
    platformFee: 160.27,
    netAmount: 719.73,
    welHomeFee: 129.55,
    ownerAmount: 590.18,
  },
  {
    propertyNum: '555',
    guest: 'Rayssa Bacellar',
    platform: 'airbnb',
    code: 'HMDCT8YS8T',
    start: '23/06/2026',
    end: '25/06/2026',
    grossAmount: 800.00,
    platformFee: 145.60,
    netAmount: 654.40,
    welHomeFee: 115.73,
    ownerAmount: 538.67,
  },
  {
    propertyNum: '555',
    guest: 'Eduardo Vinícius Santos Silva',
    platform: 'airbnb',
    code: 'HM4WC3CMAQ',
    start: '26/06/2026',
    end: '28/06/2026',
    grossAmount: 860.00,
    platformFee: 156.40,
    netAmount: 703.60,
    welHomeFee: 119.33,
    ownerAmount: 584.27,
  },
  {
    propertyNum: '555',
    guest: 'Maria Clara Oliveira',
    platform: 'airbnb',
    code: 'HM9RXBZ2KP',
    start: '29/06/2026',
    end: '01/07/2026',
    grossAmount: 960.00,
    platformFee: 174.74,
    netAmount: 785.26,
    welHomeFee: 131.43,
    ownerAmount: 653.83,
  },
]

function RepassesModal({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<number | null>(null)
  const total = mockRepasses.reduce((s, r) => s + r.ownerAmount, 0)

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ maxWidth: 430, margin: '0 auto' }}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-3xl flex flex-col max-h-[88dvh] animate-slide-up">
        {/* Header */}
        <div className="flex items-start justify-between px-5 pt-5 pb-2">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-[#e86f4b]" />
            <h2 className="text-base font-bold text-[#142733]">Repasses Pendentes</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-xl border border-[#e86f4b] cursor-pointer"
          >
            <X size={16} className="text-[#e86f4b]" />
          </button>
        </div>

        {/* Total */}
        <p className="text-center text-sm text-[#e86f4b] pb-4 px-5">
          Total projetado: <span className="font-bold">{formatCurrency(total)}</span>
        </p>

        {/* Cards */}
        <div className="flex-1 overflow-y-auto px-4 pb-5 flex flex-col gap-3">
          {mockRepasses.map((r, i) => {
            const isOpen = expanded === i
            return (
              <div
                key={i}
                className={`rounded-2xl border overflow-hidden transition-colors ${isOpen ? 'border-[#f5c4b3] bg-[#fdf3ef]' : 'border-[#f3f4f6] bg-white'}`}
              >
                {/* Card header */}
                <button
                  onClick={() => setExpanded(isOpen ? null : i)}
                  className="w-full px-4 pt-3 pb-3 text-left cursor-pointer"
                >
                  {/* Row 1: property + amount */}
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <Building2 size={13} className="text-[#9ca3af]" />
                      <span className="text-sm text-[#9ca3af]">{r.propertyNum}</span>
                    </div>
                    <span className="text-base font-bold text-[#e86f4b]">{formatCurrency(r.ownerAmount)}</span>
                  </div>
                  {/* Row 2: guest + platform + chevron */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#142733] flex-1">{r.guest}</span>
                    <span className="bg-[#f3f4f6] text-[#374151] text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0">{r.platform}</span>
                    <ChevronDown size={14} className={`text-[#9ca3af] flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                  {/* Row 3: code */}
                  <p className="text-xs mt-1.5">
                    <span className="text-[#e86f4b] opacity-70">Código da reserva: </span>
                    <span className="font-bold text-[#142733]">{r.code}</span>
                  </p>
                  {/* Row 4: dates */}
                  <div className="flex items-center gap-1.5 mt-1">
                    <Calendar size={12} className="text-[#e86f4b]" />
                    <span className="text-xs text-[#6b7280]">
                      Check-in: <span className="font-semibold text-[#374151]">{r.start}</span>
                      {' - '}
                      Check-out: <span className="font-semibold text-[#374151]">{r.end}</span>
                    </span>
                  </div>
                </button>

                {/* Extrato — expande inline */}
                {isOpen && (
                  <div className="px-4 pb-4 flex flex-col gap-2.5">
                    <div className="h-px bg-[#f5c4b3] mb-1" />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#e86f4b] flex-shrink-0" />
                        <span className="text-sm text-[#e86f4b]">Valor Bruto</span>
                      </div>
                      <span className="text-sm font-semibold text-[#374151]">{formatCurrency(r.grossAmount)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingDown size={13} className="text-[#e86f4b] flex-shrink-0" />
                        <span className="text-sm text-[#e86f4b]">Taxa {r.platform}</span>
                      </div>
                      <span className="text-sm font-semibold text-[#374151]">- {formatCurrency(r.platformFee)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#e86f4b] flex-shrink-0" />
                        <span className="text-sm text-[#e86f4b]">Valor Líquido</span>
                      </div>
                      <span className="text-sm font-semibold text-[#374151]">{formatCurrency(r.netAmount)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingDown size={13} className="text-[#e86f4b] flex-shrink-0" />
                        <span className="text-sm text-[#e86f4b]">Taxa Welhome</span>
                      </div>
                      <span className="text-sm font-semibold text-[#374151]">- {formatCurrency(r.welHomeFee)}</span>
                    </div>
                    <div className="h-px bg-[#f5c4b3]" />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign size={13} className="text-[#e86f4b] flex-shrink-0" />
                        <span className="text-sm font-semibold text-[#e86f4b]">Receita do Proprietário</span>
                      </div>
                      <span className="text-sm font-bold text-[#e86f4b]">{formatCurrency(r.ownerAmount)}</span>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function FinanceiroPage() {
  const [showGanhos, setShowGanhos] = useState(false)
  const [showRepasses, setShowRepasses] = useState(false)

  return (
    <div className="flex flex-col min-h-dvh">
      <AppHeader showLogo />

      <div className="flex flex-col gap-5 px-4 py-5">
        <div>
          <h1 className="text-2xl font-bold text-[#142733]">Financeiro</h1>
          <p className="text-sm text-[#6b7280] mt-1">Acompanhe seus ganhos e recebimentos</p>
        </div>

        {/* Ganhos do mês */}
        <button
          onClick={() => setShowGanhos(true)}
          className="w-full flex items-center gap-4 p-4 bg-white border border-[#f3f4f6] rounded-2xl shadow-sm cursor-pointer"
        >
          <div className="w-12 h-12 rounded-xl bg-[#fdf3ef] flex items-center justify-center flex-shrink-0">
            <Calendar size={22} className="text-[#e86f4b]" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-xs font-bold text-[#9ca3af] uppercase tracking-wide">Ganhos do mês</p>
            <p className="text-xl font-bold text-[#e86f4b] mt-0.5">R$ 22.102,45</p>
            <p className="text-xs text-[#6b7280]">2 reserva(s) este mês</p>
          </div>
          <ChevronDown size={18} className="text-[#9ca3af]" />
        </button>

        {/* Saldo projetado */}
        <button
          onClick={() => setShowRepasses(true)}
          className="w-full flex items-center gap-4 p-4 bg-white border border-[#f3f4f6] rounded-2xl shadow-sm cursor-pointer"
        >
          <div className="w-12 h-12 rounded-xl bg-[#fdf3ef] flex items-center justify-center flex-shrink-0">
            <TrendingUp size={22} className="text-[#e86f4b]" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-xs font-bold text-[#9ca3af] uppercase tracking-wide">Saldo projetado</p>
            <p className="text-xl font-bold text-[#e86f4b] mt-0.5">R$ 2.366,95</p>
            <p className="text-xs text-[#6b7280]">Próximos recebimentos</p>
          </div>
          <ChevronDown size={18} className="text-[#9ca3af]" />
        </button>

        {/* Receita mensal chart */}
        <div className="p-4 bg-white border border-[#f3f4f6] rounded-2xl shadow-sm">
          <div className="flex items-start gap-2 mb-4">
            <TrendingUp size={16} className="text-[#e86f4b] mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#142733]">Receita Mensal</p>
              <p className="text-xs text-[#6b7280]">Últimos 12 meses</p>
            </div>
          </div>
          <div className="flex items-end gap-1 h-24">
            {chartValues.map((v, i) => {
              const isLast = i === chartValues.length - 1
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-t-sm transition-all ${isLast ? 'bg-[#e86f4b]' : 'bg-[#fdf3ef]'}`}
                    style={{ height: `${(v / maxVal) * 80}px` }}
                  />
                  <span className="text-[8px] text-[#9ca3af]">{chartMonths[i]}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {showGanhos && <GanhosModal onClose={() => setShowGanhos(false)} />}
      {showRepasses && <RepassesModal onClose={() => setShowRepasses(false)} />}
    </div>
  )
}
