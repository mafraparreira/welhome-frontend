import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, MapPin, Calendar, DollarSign } from 'lucide-react'

const mockProp = {
  id: '2',
  name: 'Casa em Ubatuba',
  location: 'Ubatuba – São Paulo',
  status: 'em_analise',
  description:
    'lorem ipsum dot sit ametlorem ipsum dot sit ametlorem ipsum dot sit ametlorem ipsum dot sit amet',
  image: null as string | null,
}

const statusLabel: Record<string, string> = {
  em_analise: 'em análise pelo time',
  ativo: 'Ativo',
  em_processo: 'Em processo',
}

const statusStyle: Record<string, string> = {
  em_analise: 'bg-[#374151] text-white',
  ativo: 'bg-[#dcfce7] text-[#16a34a]',
  em_processo: 'bg-[#fdf3ef] text-[#e86f4b]',
}

export default function PropriedadeDetalhesPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const prop = { ...mockProp, id: id || '2' }

  return (
    <div className="flex flex-col bg-white">
      {/* Back button over image */}
      <div className="relative">
        <div className="h-52 bg-[#d1d5db]" style={prop.image ? { backgroundImage: `url(${prop.image})`, backgroundSize: 'cover' } : {}} />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm flex items-center gap-1 px-3 py-2 rounded-xl shadow cursor-pointer"
        >
          <ChevronLeft size={16} className="text-[#142733]" />
          <span className="text-sm font-semibold text-[#142733]">Voltar</span>
        </button>
      </div>

      <div className="flex flex-col gap-5 px-4 py-5">
        {/* Name + status */}
        <div>
          <div className="flex items-start justify-between gap-3 mb-1">
            <h1 className="text-xl font-bold text-[#142733]">{prop.name}</h1>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${statusStyle[prop.status]}`}
            >
              {statusLabel[prop.status]}
            </span>
          </div>
          <p className="flex items-center gap-1 text-sm text-[#6b7280]">
            <MapPin size={13} />
            {prop.location}
          </p>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-base font-bold text-[#142733] mb-2">Descrição</h2>
          <p className="text-sm text-[#6b7280] leading-relaxed">{prop.description}</p>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/app/calendario')}
            className="flex flex-col items-center gap-2 p-4 bg-[#fdf3ef] rounded-2xl cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center">
              <Calendar size={20} className="text-[#e86f4b]" />
            </div>
            <span className="text-sm font-semibold text-[#142733]">Reservas</span>
          </button>

          <button
            onClick={() => navigate('/app/financeiro')}
            className="flex flex-col items-center gap-2 p-4 bg-[#fdf3ef] rounded-2xl cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center">
              <DollarSign size={20} className="text-[#e86f4b]" />
            </div>
            <span className="text-sm font-semibold text-[#142733]">Financeiro</span>
          </button>
        </div>
      </div>
    </div>
  )
}
