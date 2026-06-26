import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import AppHeader from '../../components/shared/AppHeader'

const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]

type DayType = 'livre' | 'booking' | 'airbnb' | 'bloqueio' | 'cancelada'

const mockDays: Record<number, DayType> = {
  1: 'bloqueio', 2: 'bloqueio', 3: 'bloqueio',
  12: 'booking', 13: 'booking', 14: 'booking', 15: 'booking',
}

const dayColors: Record<DayType, string> = {
  livre: 'bg-white text-[#142733]',
  booking: 'bg-[#3b82f6] text-white',
  airbnb: 'bg-[#ef4444] text-white',
  bloqueio: 'bg-[#e86f4b] text-white',
  cancelada: 'bg-[#374151] text-white',
}

interface Reservation {
  day: number
  type: DayType
  guest?: string
  platform?: string
  checkIn?: string
  checkOut?: string
  nights?: number
  ref?: string
  valorBruto?: number
  taxaPlataforma?: number
  parceliaWelhome?: number
  receitaProprietario?: number
}

const mockReservations: Reservation[] = [
  {
    day: 12,
    type: 'booking',
    guest: 'Augusto Silva',
    platform: 'Booking.com',
    checkIn: '12/01/2026',
    checkOut: '15/01/2026',
    nights: 3,
    ref: 'GY-RaSxg44q',
    valorBruto: 28077.30,
    taxaPlataforma: -4851.76,
    parceliaWelhome: -650.76,
    receitaProprietario: 22102.45,
  },
]

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}
function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

function formatCurrency(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function ReservationModal({ res, onClose }: { res: Reservation; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ maxWidth: 430, margin: '0 auto' }}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-3xl flex flex-col max-h-[85dvh] animate-slide-up">
        {/* Header */}
        <div className="flex items-start justify-between px-5 pt-5 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#fdf3ef] flex items-center justify-center">
              <span className="text-[#e86f4b] text-base">$</span>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#142733]">Detalhamento Financeiro</h2>
              <p className="text-xs text-[#6b7280]">Todas as porcentagens e valores debitados</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] cursor-pointer">
            <X size={18} className="text-[#6b7280]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6">
          {/* Reservation info */}
          <div className="bg-[#f9fafb] rounded-2xl p-4 mb-4 flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#6b7280]">0</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#142733]">
                <span>👤</span>
                <span className="font-semibold">{res.guest}</span>
              </div>
              <span className="bg-[#e5e7eb] text-[#374151] text-xs px-2 py-0.5 rounded-full font-medium">
                {res.platform}
              </span>
            </div>
            <p className="text-xs text-[#6b7280]">
              📅 Check-in: {res.checkIn} Check-out: {res.checkOut}
            </p>
            <p className="text-xs text-[#6b7280]">🌙 {res.nights} noites</p>
            <p className="text-xs text-[#6b7280]">💳 Ref: {res.ref}</p>
          </div>

          {/* Extrato */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[#e86f4b] font-bold">$</span>
              <p className="text-sm font-bold text-[#142733]">Extrato Financeiro</p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border-2 border-[#d1d5db]" />
                  <span className="text-sm text-[#374151]">Valor Bruto da Reserva</span>
                </div>
                <span className="text-sm font-semibold text-[#142733]">
                  {formatCurrency(res.valorBruto ?? 0)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[#e86f4b] text-sm">↘</span>
                  <span className="text-sm text-[#374151]">Taxa {res.platform}</span>
                </div>
                <span className="text-sm font-semibold text-[#dc2626]">
                  {formatCurrency(res.taxaPlataforma ?? 0)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border-2 border-[#d1d5db]" />
                  <span className="text-sm text-[#374151]">Valor líquido da Reserva</span>
                </div>
                <span className="text-sm font-semibold text-[#142733]">
                  {formatCurrency(res.valorBruto ?? 0)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-[#374151]">Parceria Welhome</span>
                <span className="text-sm font-semibold text-[#dc2626]">
                  {formatCurrency(res.parceliaWelhome ?? 0)}
                </span>
              </div>
            </div>

            {/* Receita do Proprietário */}
            <div className="mt-4 bg-[#fff8f5] border border-[#f5c6b5] rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[#e86f4b]">↗</span>
                <span className="text-sm font-bold text-[#142733]">Receita do Proprietário</span>
              </div>
              <p className="text-2xl font-bold text-[#e86f4b]">
                {formatCurrency(res.receitaProprietario ?? 0)}
              </p>
              <p className="text-xs text-[#6b7280] mt-1">Valor final que você receberá</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CalendarioPage() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selectedRes, setSelectedRes] = useState<Reservation | null>(null)

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfWeek(year, month)
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : i - firstDay + 1
  )

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1) }
    else setMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1) }
    else setMonth(m => m + 1)
  }

  const reservas = Object.values(mockDays).filter(t => t === 'booking' || t === 'airbnb').length
  const bloqueios = Object.values(mockDays).filter(t => t === 'bloqueio').length

  function handleDayTap(day: number) {
    const type = mockDays[day]
    if (type === 'booking' || type === 'airbnb') {
      const res = mockReservations.find(r => r.day === day)
      if (res) setSelectedRes(res)
    }
  }

  return (
    <div className="flex flex-col min-h-dvh">
      <AppHeader
        showLogo={false}
        showBack
        title="Propriedade 0"
        subtitle="Calendário de reservas"
      />

      <div className="flex flex-col px-4 py-5 gap-4">
        {/* Month navigation */}
        <div className="flex items-center justify-between">
          <button onClick={prevMonth} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] cursor-pointer">
            <ChevronLeft size={20} className="text-[#142733]" />
          </button>
          <span className="font-bold text-[#142733]">
            {MONTHS[month]} De {year}
          </span>
          <button onClick={nextMonth} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] cursor-pointer">
            <ChevronRight size={20} className="text-[#142733]" />
          </button>
        </div>

        {/* Stats badges */}
        <div className="flex gap-2">
          <span className="px-3 py-1.5 bg-[#dcfce7] text-[#16a34a] text-xs font-semibold rounded-full">
            {reservas} reserva(s)
          </span>
          <span className="px-3 py-1.5 bg-[#fdf3ef] text-[#e86f4b] text-xs font-semibold rounded-full">
            {bloqueios} bloqueio(s)
          </span>
        </div>

        {/* Calendar grid */}
        <div>
          <div className="grid grid-cols-7 mb-1">
            {DAYS.map(d => (
              <div key={d} className="text-center text-xs text-[#9ca3af] font-medium py-2">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((day, i) => {
              if (!day) return <div key={i} />
              const type = mockDays[day] as DayType | undefined
              const isClickable = type === 'booking' || type === 'airbnb'
              return (
                <button
                  key={i}
                  onClick={() => day && handleDayTap(day)}
                  disabled={!isClickable}
                  className={`
                    aspect-square flex items-center justify-center
                    text-sm font-medium rounded-xl
                    ${type ? dayColors[type] : 'text-[#142733]'}
                    ${isClickable ? 'cursor-pointer' : 'cursor-default'}
                  `}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="border-t border-[#f3f4f6] pt-4 grid grid-cols-2 gap-y-2 gap-x-4">
          {[
            { color: 'bg-white border border-[#e5e7eb]', label: 'Livre' },
            { color: 'bg-[#374151]', label: 'Cancelada' },
            { color: 'bg-[#3b82f6]', label: 'Booking' },
            { color: 'bg-[#e86f4b]', label: 'Bloqueio manual' },
            { color: 'bg-[#ef4444]', label: 'Airbnb' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-md flex-shrink-0 ${color}`} />
              <span className="text-xs text-[#6b7280]">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {selectedRes && (
        <ReservationModal res={selectedRes} onClose={() => setSelectedRes(null)} />
      )}
    </div>
  )
}
