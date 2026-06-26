import { useNavigate } from 'react-router-dom'
import { MapPin, Plus, ChevronRight } from 'lucide-react'
import AppHeader from '../../components/shared/AppHeader'

type PropertyStatus = 'em_processo' | 'em_analise' | 'ativo'

interface Property {
  id: string
  name: string
  address: string
  status: PropertyStatus
  image: string | null
}

interface Reservation {
  id: string
  guest: string
  property: string
  date: string
  nights: number
}

const mockProperties: Property[] = [
  { id: '1', name: 'Casa em Ubatuba', address: 'Ubatuba – SP', status: 'ativo', image: null },
  { id: '2', name: 'Casa em Ubatuba', address: 'Ubatuba – SP', status: 'ativo', image: null },
]

const mockReservations: Reservation[] = [
  { id: '1', guest: 'Ana Costa', property: 'Casa em Ubatuba', date: '15 Jun', nights: 4 },
  { id: '2', guest: 'Bruno Lima', property: 'Casa em Ubatuba', date: '22 Jun', nights: 2 },
]

const statusLabel: Record<PropertyStatus, string> = {
  em_processo: 'Em processo',
  em_analise: 'Em análise',
  ativo: 'Ativo',
}

const statusStyle: Record<PropertyStatus, string> = {
  em_processo: 'bg-[#fdf3ef] text-[#e86f4b]',
  em_analise: 'bg-[#374151] text-white',
  ativo: 'bg-[#16a34a] text-white',
}

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()
}

function DonutChart({ pct }: { pct: number }) {
  const r = 30
  const circ = 2 * Math.PI * r
  const filled = (pct / 100) * circ
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center flex-shrink-0">
      <svg width="80" height="80" className="absolute inset-0">
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="#e86f4b"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circ}`}
          transform="rotate(-90 40 40)"
        />
      </svg>
      <div className="flex flex-col items-center z-10 pointer-events-none">
        <span className="text-[#e86f4b] font-bold text-[15px] leading-none">{pct}%</span>
        <span className="text-white/50 text-[9px] mt-0.5">ocupação</span>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const navigate = useNavigate()

  function handlePropertyTap(p: Property) {
    if (p.status === 'em_processo') navigate(`/app/propriedade/${p.id}/processo`)
    else navigate(`/app/propriedade/${p.id}`)
  }

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      <AppHeader showLogo />

      <div className="flex-1 px-4 py-5 flex flex-col gap-5 pb-10">
        {/* Greeting */}
        <div>
          <p className="text-sm text-[#6b7280]">Boa tarde,</p>
          <h1 className="text-2xl font-bold text-[#142733]">José Silva 👋</h1>
        </div>

        {/* Visão geral card */}
        <div className="bg-[#142733] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white font-bold text-base">Visão geral</span>
            <span className="bg-[#1e3548] text-white/60 text-xs font-medium px-3 py-1 rounded-full">
              Junho 2026
            </span>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div className="flex-1">
              <p className="text-white/50 text-xs mb-1">Reservas no mês</p>
              <p className="text-white font-bold text-5xl leading-none">221</p>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-[#14532d]/60 text-[#4ade80] text-xs font-semibold px-3 py-1.5 rounded-full">
                <span>↗</span>
                <span>+8% vs mês passado</span>
              </div>
            </div>
            <DonutChart pct={64} />
          </div>
        </div>

        {/* Suas propriedades */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-[#142733]">Suas propriedades</h2>
            <button className="flex items-center gap-0.5 text-sm text-[#e86f4b] font-semibold cursor-pointer">
              Ver todas <ChevronRight size={14} strokeWidth={2.5} />
            </button>
          </div>

          {/* Add button — solid coral outline */}
          <button
            onClick={() => navigate('/app/cadastro-proprietario/dados-pessoais')}
            className="w-full h-12 border border-[#e86f4b] rounded-2xl text-sm text-[#e86f4b] font-semibold flex items-center justify-center gap-2 cursor-pointer mb-3 active:bg-[#fdf3ef] transition-colors"
          >
            <Plus size={16} strokeWidth={2.5} />
            Adicionar
          </button>

          {/* 2-column property grid */}
          <div className="grid grid-cols-2 gap-3">
            {mockProperties.map(p => (
              <button
                key={p.id}
                onClick={() => handlePropertyTap(p)}
                className="text-left bg-white border border-[#f3f4f6] rounded-2xl overflow-hidden shadow-sm cursor-pointer active:scale-[0.98] transition-transform"
              >
                {/* Image / placeholder */}
                <div
                  className="relative h-28 bg-[#c8cdd2] bg-cover bg-center"
                  style={p.image ? { backgroundImage: `url(${p.image})` } : {}}
                >
                  <span
                    className={`absolute top-2 left-2 text-xs font-bold px-2.5 py-1 rounded-full ${statusStyle[p.status]}`}
                  >
                    {statusLabel[p.status]}
                  </span>
                </div>
                {/* Info */}
                <div className="p-3">
                  <p className="text-sm font-bold text-[#142733] truncate">{p.name}</p>
                  <p className="flex items-center gap-1 text-xs text-[#6b7280] mt-0.5">
                    <MapPin size={10} className="flex-shrink-0" />
                    <span className="truncate">{p.address}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Próximas reservas */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-[#142733]">Próximas reservas</h2>
            <button onClick={() => navigate('/app/calendario')} className="flex items-center gap-0.5 text-sm text-[#e86f4b] font-semibold cursor-pointer">
              Ver todas <ChevronRight size={14} strokeWidth={2.5} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {mockReservations.map(r => (
              <div
                key={r.id}
                className="bg-white border border-[#f3f4f6] rounded-2xl p-4 flex items-center gap-3 shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-[#e5e7eb] flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-[#6b7280]">{initials(r.guest)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#142733]">{r.guest}</p>
                  <p className="text-xs text-[#6b7280] truncate">{r.property}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-[#e86f4b]">{r.date}</p>
                  <p className="text-xs text-[#6b7280]">{r.nights} noites</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
