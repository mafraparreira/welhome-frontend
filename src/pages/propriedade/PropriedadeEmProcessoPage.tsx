import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  MapPin,
  Star,
  CheckCircle2,
  Lock,
  Home,
  Sparkles,
  LayoutGrid,
  BedDouble,
  Calendar,
  FileText,
  KeyRound,
  Clock,
  PlusCircle,
  X,
  Save,
  ClipboardList,
  Info,
  ChevronRight,
} from 'lucide-react'
import AppHeader from '../../components/shared/AppHeader'

// ─── Types ──────────────────────────────────────────────────────────────────

type StepStatus = 'pending' | 'locked' | 'complete'

interface Step {
  id: string
  title: string
  subtitle: string
  Icon: typeof Home
  status: StepStatus
}

// ─── Initial step data ────────────────────────────────────────────────────────

const INITIAL_STEPS: Step[] = [
  { id: 'sobre', title: 'Sobre a Propriedade', subtitle: 'Tipo e perfil de hóspedes', Icon: Home, status: 'pending' },
  { id: 'diferenciais', title: 'Diferenciais', subtitle: 'O que torna seu imóvel especial', Icon: Sparkles, status: 'locked' },
  { id: 'estrutura', title: 'Estrutura do Espaço', subtitle: 'Itens de sala e cozinha', Icon: LayoutGrid, status: 'locked' },
  { id: 'quartos', title: 'Quartos e Banheiros', subtitle: 'Configuração dos cômodos', Icon: BedDouble, status: 'locked' },
  { id: 'calendario', title: 'Calendário', subtitle: 'Reservas e plataformas', Icon: Calendar, status: 'locked' },
  { id: 'regras', title: 'Regras Gerais', subtitle: 'Políticas da propriedade', Icon: FileText, status: 'locked' },
  { id: 'entrada', title: 'Entrada do Hóspede', subtitle: 'Instruções e comodidades', Icon: KeyRound, status: 'locked' },
  { id: 'disponibilidade', title: 'Disponibilidade', subtitle: 'Calendário de disponibilidade', Icon: Clock, status: 'locked' },
  { id: 'servicos', title: 'Serviços Adicionais', subtitle: 'Serviços extras oferecidos', Icon: PlusCircle, status: 'locked' },
]

// ─── Subcomponents ──────────────────────────────────────────────────────────

function StepIcon({ step }: { step: Step }) {
  if (step.status === 'complete') {
    return (
      <div className="w-12 h-12 rounded-xl bg-[#fdf3ef] flex items-center justify-center flex-shrink-0">
        <CheckCircle2 size={22} className="text-[#e86f4b]" />
      </div>
    )
  }
  if (step.status === 'locked') {
    return (
      <div className="w-12 h-12 rounded-xl bg-[#f3f4f6] flex items-center justify-center flex-shrink-0">
        <Lock size={20} className="text-[#9ca3af]" />
      </div>
    )
  }
  return (
    <div className="w-12 h-12 rounded-xl bg-[#fdf3ef] flex items-center justify-center flex-shrink-0">
      <step.Icon size={22} className="text-[#e86f4b]" />
    </div>
  )
}

function StatusBadge({ status }: { status: StepStatus }) {
  if (status === 'pending')
    return <span className="text-xs font-semibold text-[#e86f4b] bg-[#fdf3ef] px-2.5 py-1 rounded-full flex-shrink-0">Pendente</span>
  if (status === 'locked')
    return <span className="text-xs font-semibold text-[#9ca3af] bg-[#f3f4f6] px-2.5 py-1 rounded-full flex-shrink-0">Bloqueado</span>
  return <span className="text-xs font-semibold text-[#e86f4b] bg-[#fdf3ef] px-2.5 py-1 rounded-full flex-shrink-0">Completo</span>
}

// ─── Modal shell ─────────────────────────────────────────────────────────────

function ModalShell({
  title,
  onClose,
  onSave,
  children,
}: {
  title: string
  onClose: () => void
  onSave: () => void
  children: React.ReactNode
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ maxWidth: 430, left: '50%', transform: 'translateX(-50%)' }}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-3xl flex flex-col max-h-[90dvh]">
        <div className="flex items-center justify-between px-5 pt-5 pb-2">
          <h2 className="text-lg font-bold text-[#142733]">{title}</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] cursor-pointer">
            <X size={20} className="text-[#6b7280]" />
          </button>
        </div>
        <p className="px-5 pb-3 text-sm text-[#e86f4b] font-medium">
          Preencha as informações abaixo e salve para continuar.
        </p>

        <div className="flex-1 overflow-y-auto px-5 pb-4">
          {children}
        </div>

        <div className="flex gap-3 px-5 py-4 border-t border-[#f3f4f6]">
          <button
            onClick={onClose}
            className="flex-1 h-12 rounded-xl border border-[#e5e7eb] text-[#374151] font-semibold text-sm cursor-pointer"
          >
            Cancelar
          </button>
          <button
            onClick={onSave}
            className="flex-1 h-12 rounded-xl bg-[#e86f4b]/60 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Save size={16} />
            Salvar
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Step form contents ──────────────────────────────────────────────────────

function SobreForm() {
  const [perfis, setPerfis] = useState<string[]>([])
  const [tipo, setTipo] = useState('')
  const [estruturaLazer, setEstruturaLazer] = useState('')
  const [itensLazer, setItensLazer] = useState<string[]>([])
  const [alguemMora, setAlguemMora] = useState('')

  const perfisOpts = ['Viagem em família', 'Viagem em casal', 'Viagem de amigos', 'Viagem a negócios']
  const tiposOpts = ['Apartamento', 'Casa', 'Studio', 'Kitnet / Loft', 'Cabana / Chalé', 'Sítio / Chácara', 'Suite (quarto)', 'Duplex / Triplex', 'Outros']
  const estruturaOpts = ['Estrutura na propriedade – Privativa', 'Estrutura na propriedade – Compartilhada', 'Estrutura do condomínio', 'Não há estrutura de lazer']
  const itensLazerOpts = [
    'Piscina', 'SPA', 'Churrasqueira', 'Lavanderia compartilhada (Sem custo)',
    'Quadra Esportiva', 'Lavanderia compartilhada (Com custo)', 'Brinquedoteca', 'Campo de Futebol',
    'Mercadinho', 'Cinema', 'Academia', 'Sauna', 'Salão de festas', 'Artigos de Praia',
    'Espaço Pet', 'Jardim ou pátio', 'Espaço cowork (Trabalho)', 'Elevador',
    'Área Gourmet', 'Varanda', 'Banheira de hidromassagem / Jacuzzi', 'Nenhum item',
  ]

  function togglePerfil(p: string) {
    setPerfis(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p])
  }

  function toggleItemLazer(item: string) {
    setItensLazer(prev => prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item])
  }

  const mostrarItensLazer = estruturaLazer !== '' && estruturaLazer !== 'Não há estrutura de lazer'

  return (
    <div className="flex flex-col gap-5">
      {/* Perfil de hóspedes */}
      <div>
        <p className="text-sm font-semibold text-[#142733] mb-2">
          Para qual perfil de hóspedes você acha que o seu imóvel é mais atrativo? <span className="text-[#e86f4b]">*</span>
        </p>
        <div className="flex flex-col gap-2">
          {perfisOpts.map(p => (
            <label key={p} className="flex items-center gap-3 py-1 cursor-pointer" onClick={() => togglePerfil(p)}>
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                perfis.includes(p) ? 'bg-[#e86f4b] border-[#e86f4b]' : 'border-[#d1d5db] bg-white'
              }`}>
                {perfis.includes(p) && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-[#374151]">{p}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Tipo do imóvel */}
      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">Qual o tipo do seu imóvel? <span className="text-[#e86f4b]">*</span></p>
        <div className="relative">
          <select
            value={tipo}
            onChange={e => setTipo(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#6b7280] outline-none appearance-none bg-white focus:border-[#e86f4b] cursor-pointer"
          >
            <option value="">Selecione o tipo</option>
            {tiposOpts.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]">▾</div>
        </div>
      </div>

      {/* Estrutura de lazer */}
      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">Qual tipo de estrutura de lazer da propriedade? <span className="text-[#e86f4b]">*</span></p>
        <div className="relative">
          <select
            value={estruturaLazer}
            onChange={e => setEstruturaLazer(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#6b7280] outline-none appearance-none bg-white focus:border-[#e86f4b] cursor-pointer"
          >
            <option value="">Selecione</option>
            {estruturaOpts.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]">▾</div>
        </div>

        {mostrarItensLazer && (
          <div className="mt-4">
            <p className="text-sm font-semibold text-[#142733] mb-2">
              Quais itens o hóspede pode acessar? <span className="text-[#e86f4b]">*</span>
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {itensLazerOpts.map(item => (
                <label key={item} className="flex items-start gap-2 py-1 cursor-pointer" onClick={() => toggleItemLazer(item)}>
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    itensLazer.includes(item) ? 'bg-[#e86f4b] border-[#e86f4b]' : 'border-[#d1d5db] bg-white'
                  }`}>
                    {itensLazer.includes(item) && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-[#374151] leading-snug">{item}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Alguém mora no imóvel */}
      <RadioGroup
        label="Alguém mora no imóvel, há imóveis no mesmo terreno ou alguém terá acesso ao imóvel durante a estadia do hóspede?"
        value={alguemMora}
        onChange={setAlguemMora}
      />
    </div>
  )
}

function CalendarioForm() {
  const [reservas, setReservas] = useState('0')
  const [datas, setDatas] = useState<{ checkin: string; checkout: string }[]>([])
  const [plataformas, setPlataformas] = useState<string[]>([])
  const [links, setLinks] = useState<Record<string, string>>({})
  const opts = ['Airbnb', 'Booking.com', 'Redes sociais (Facebook/WhatsApp)', 'Outros', 'Não locava anteriormente']
  const NAO_LOCAVA = 'Não locava anteriormente'

  function setData(index: number, field: 'checkin' | 'checkout', value: string) {
    setDatas(prev => {
      const next = [...prev]
      if (!next[index]) next[index] = { checkin: '', checkout: '' }
      next[index] = { ...next[index], [field]: value }
      return next
    })
  }

  function handleReservasChange(val: string) {
    setReservas(val)
    const n = Math.max(0, parseInt(val) || 0)
    setDatas(prev => {
      const next = [...prev]
      while (next.length < n) next.push({ checkin: '', checkout: '' })
      return next.slice(0, n)
    })
  }

  function toggle(p: string) {
    setPlataformas(prev => {
      if (prev.includes(p)) {
        setLinks(l => { const next = { ...l }; delete next[p]; return next })
        return prev.filter(x => x !== p)
      }
      if (p === NAO_LOCAVA) return [NAO_LOCAVA]
      return [...prev.filter(x => x !== NAO_LOCAVA), p]
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-4 flex flex-col gap-3">
        <div>
          <p className="text-sm font-semibold text-[#142733]">
            Quantas reservas futuras existem para propriedade? <span className="text-[#e86f4b]">*</span>
          </p>
          <p className="text-xs text-[#e86f4b] mt-0.5">Antes da parceria com a Welhome</p>
        </div>
        <input
          type="number"
          min={0}
          value={reservas}
          onChange={e => handleReservasChange(e.target.value)}
          className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#142733] outline-none focus:border-[#e86f4b]"
        />

        {datas.map((d, i) => (
          <div key={i} className="flex flex-col gap-3 pt-1 border-t border-[#f3f4f6]">
            <p className="text-xs font-semibold text-[#e86f4b] uppercase tracking-wide">
              Reserva {i + 1}
            </p>
            <div className="flex gap-3">
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#142733] mb-1">
                  Check-in <span className="text-[#e86f4b]">*</span>
                </p>
                <input
                  type="date"
                  value={d.checkin}
                  onChange={e => setData(i, 'checkin', e.target.value)}
                  required
                  className="w-full h-11 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b]"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#142733] mb-1">
                  Check-out <span className="text-[#e86f4b]">*</span>
                </p>
                <input
                  type="date"
                  value={d.checkout}
                  min={d.checkin}
                  onChange={e => setData(i, 'checkout', e.target.value)}
                  required
                  className="w-full h-11 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-3">
          O imóvel já está anunciado em quais plataformas? <span className="text-[#e86f4b]">*</span>
        </p>
        <div className="flex flex-col gap-2">
          {opts.map(o => {
            const checked = plataformas.includes(o)
            const precisaLink = checked && o !== NAO_LOCAVA
            return (
              <div key={o} className="flex flex-col gap-2">
                <label className="flex items-center gap-3 py-1 cursor-pointer" onClick={() => toggle(o)}>
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                    checked ? 'bg-[#e86f4b] border-[#e86f4b]' : 'border-[#d1d5db] bg-white'
                  }`}>
                    {checked && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-[#374151]">{o}</span>
                </label>

                {precisaLink && (
                  <div className="ml-8">
                    <p className="text-xs font-semibold text-[#142733] mb-1">
                      Link do anúncio no {o} <span className="text-[#e86f4b]">*</span>
                    </p>
                    <input
                      type="url"
                      placeholder={`https://www.${o.toLowerCase().split(' ')[0]}.com/...`}
                      value={links[o] || ''}
                      onChange={e => setLinks(prev => ({ ...prev, [o]: e.target.value }))}
                      required
                      className="w-full h-11 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af]"
                    />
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

function RadioGroup({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="text-sm font-semibold text-[#142733] mb-2">{label} <span className="text-[#e86f4b]">*</span></p>
      <div className="flex flex-col gap-2">
        {['Sim', 'Não'].map(v => {
          const val = v === 'Sim' ? 'sim' : 'nao'
          return (
            <label key={v} className="flex items-center gap-2 cursor-pointer">
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${value === val ? 'border-[#e86f4b]' : 'border-[#d1d5db]'}`}
                onClick={() => onChange(val)}
              >
                {value === val && <div className="w-2.5 h-2.5 rounded-full bg-[#e86f4b]" />}
              </div>
              <span className="text-sm text-[#374151]">{v}</span>
            </label>
          )
        })}
      </div>
    </div>
  )
}

function VagasSelect({ label }: { label: string }) {
  return (
    <div>
      <p className="text-sm font-semibold text-[#142733] mb-1">{label} <span className="text-[#e86f4b]">*</span></p>
      <div className="relative">
        <select className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#6b7280] outline-none appearance-none bg-white">
          <option value="">Selecione</option>
          {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]">▾</div>
      </div>
    </div>
  )
}

function RegrasForm() {
  const [festas, setFestas] = useState('sim')
  const [qtdFesta, setQtdFesta] = useState('')
  const [eventos, setEventos] = useState('sim')
  const [qtdEvento, setQtdEvento] = useState('')
  const [barulho, setBarulho] = useState('sim')
  const [estacionamento, setEstacionamento] = useState('')
  const [valorDiaria, setValorDiaria] = useState('')
  const [camera, setCamera] = useState('nao')

  const tiposEstacionamento = [
    'Estacionamento gratuito no local',
    'Estacionamento pago no local',
    'Estacionamento na rua (gratuito)',
    'Estacionamento na rua (pago)',
    'Não há estacionamento',
  ]

  const showVagas = estacionamento === 'Estacionamento gratuito no local' || estacionamento === 'Estacionamento pago no local'
  const showValor = estacionamento === 'Estacionamento pago no local'

  return (
    <div className="flex flex-col gap-5">
      <RadioGroup label="Permitido festas?" value={festas} onChange={setFestas} />
      {festas === 'sim' && (
        <div>
          <p className="text-sm font-semibold text-[#142733] mb-1">Até quantas pessoas por festa? <span className="text-[#e86f4b]">*</span></p>
          <input
            type="text"
            placeholder="Ex: 30"
            value={qtdFesta}
            onChange={e => setQtdFesta(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm outline-none focus:border-[#e86f4b]"
          />
        </div>
      )}

      <RadioGroup label="Permitido eventos?" value={eventos} onChange={setEventos} />
      {eventos === 'sim' && (
        <div>
          <p className="text-sm font-semibold text-[#142733] mb-1">Até quantas pessoas por evento? <span className="text-[#e86f4b]">*</span></p>
          <input
            type="text"
            placeholder="Ex: 50"
            value={qtdEvento}
            onChange={e => setQtdEvento(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm outline-none focus:border-[#e86f4b]"
          />
        </div>
      )}

      <RadioGroup label="Restrição de barulho entre 10PM e 8AM?" value={barulho} onChange={setBarulho} />

      {/* Estacionamento */}
      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">Tipo de estacionamento <span className="text-[#e86f4b]">*</span></p>
        <div className="relative">
          <select
            value={estacionamento}
            onChange={e => setEstacionamento(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-[#e86f4b] text-sm text-[#142733] outline-none appearance-none bg-white cursor-pointer"
          >
            <option value="">Selecione o tipo</option>
            {tiposEstacionamento.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]">▾</div>
        </div>
      </div>

      {showValor && (
        <div>
          <p className="text-sm font-semibold text-[#142733] mb-1">Média do valor por diária <span className="text-[#e86f4b]">*</span></p>
          <input
            type="text"
            placeholder="Ex: R$ 20,00"
            value={valorDiaria}
            onChange={e => setValorDiaria(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm outline-none focus:border-[#e86f4b]"
          />
        </div>
      )}

      {showVagas && (
        <>
          <VagasSelect label="Quantas vagas?" />
          <VagasSelect label="Quantas vagas cobertas?" />
          <VagasSelect label="Quantas vagas descobertas?" />
        </>
      )}

      <RadioGroup label="Possui câmera de segurança?" value={camera} onChange={setCamera} />
    </div>
  )
}

const QUARTO_AMENITIES = [
  'Banheiro (suíte)', 'Ar condicionado', 'Aquecedor',
  'Capa de colchão', 'Lençol e fronha', 'Cobertor',
  'Cabides', 'Cortinas blackout / Cortinas de escurecimento', 'Armário ou Guarda-Roupa',
  'Cama de casal', 'Cama de casal Queen size', 'Cama de casal King size',
  'Cama de solteiro', 'Beliches ou Bicama', 'Colchão no chão',
  'Travesseiros', 'Cobertores', 'Mosquiteiro',
  'Luminária', 'TV', 'TV com Netflix',
]

// Bed types that trigger conditional fields when checked
const BED_CONDITIONALS: { label: string; hasQty: boolean; hasColchao: boolean }[] = [
  { label: 'Cama de casal', hasQty: true, hasColchao: false },
  { label: 'Cama de casal Queen size', hasQty: true, hasColchao: false },
  { label: 'Cama de casal King size', hasQty: true, hasColchao: false },
  { label: 'Cama de solteiro', hasQty: true, hasColchao: false },
  { label: 'Beliches ou Bicama', hasQty: true, hasColchao: false },
  { label: 'Colchão no chão', hasQty: false, hasColchao: true },
]

const TIPO_COLCHAO = ['Espuma', 'Mola', 'Mola ensacada', 'Pillow top', 'Ortopédico', 'Látex', 'Viscoelástico']

interface QuartoState {
  selected: string[]
  bedQty: Record<string, string>
  bedTipo: Record<string, string>
  bedQtdColchoes: Record<string, string>
}

function makeQuarto(): QuartoState {
  return { selected: [], bedQty: {}, bedTipo: {}, bedQtdColchoes: {} }
}

function QuartosForm() {
  const [hospedes, setHospedes] = useState('1')
  const [banheiros, setBanheiros] = useState('1')
  const [quartos, setQuartos] = useState('1')
  const [quartoData, setQuartoData] = useState<QuartoState[]>(() => Array.from({ length: 10 }, makeQuarto))
  const [itensBanheiro, setItensBanheiro] = useState<string[]>([])
  const [itensServico, setItensServico] = useState<string[]>([])
  const [itensCriancas, setItensCriancas] = useState<string[]>([])
  const [acessibilidade, setAcessibilidade] = useState<string[]>([])

  const ITENS_BANHEIRO = [
    'Toalhas fornecidas (Mínimo 1 por hóspede)', 'Sabonete', 'Shampoo',
    'Condicionador', 'Banheira de hidromassagem / Jacuzzi', 'Secador de cabelo',
    'Chuveiro à gás', 'Chuveiro elétrico', 'Papel higiênico',
  ]
  const ITENS_SERVICO = [
    'Sem área de serviço', 'Máquina de lavar', 'Secadora',
    'Ferro de passar', 'Produtos de limpeza', 'Tábua de passar',
    'Varal de roupas', 'Tanque',
  ]
  const ITENS_CRIANCAS = [
    'Banheira para bebê', 'Protetores de canto de mesa', 'Protetores de janela / Rede de proteção',
    'Protetores de lareira', 'Protetores de tomada', 'Portões de escada',
    'Mosqueteiro', 'Berço', 'Berço portátil',
    'Brinquedos e livros para crianças',
  ]
  const ITENS_ACESSIBILIDADE = [
    'Elevador', 'Casa térrea', 'Porta larga',
    'Corrimãos para chuveiro', 'Corrimãos no vaso sanitário', 'Espaço amplo de acesso ao chuveiro e sanitário',
    'Chuveiro com banco ou cadeira de banho', 'Caminho de entrada iluminado à noite', 'Estacionamento para pessoas com mobilidade reduzida',
    'Não há',
  ]

  function toggleCheck(setter: React.Dispatch<React.SetStateAction<string[]>>, item: string) {
    setter(prev => prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item])
  }

  const qtdQuartos = Math.max(1, Math.min(10, parseInt(quartos) || 1))

  function toggleItem(qi: number, item: string) {
    setQuartoData(prev => prev.map((q, i) => {
      if (i !== qi) return q
      const selected = q.selected.includes(item) ? q.selected.filter(x => x !== item) : [...q.selected, item]
      return { ...q, selected }
    }))
  }

  function setField(qi: number, field: 'bedQty' | 'bedTipo' | 'bedQtdColchoes', key: string, val: string) {
    setQuartoData(prev => prev.map((q, i) => {
      if (i !== qi) return q
      return { ...q, [field]: { ...q[field], [key]: val } }
    }))
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">
          Quantidade total de hóspedes? <span className="text-[#e86f4b]">*</span>
        </p>
        <p className="text-xs text-[#e86f4b] mb-2">Cada hóspede deve ter uma cama, colchão ou sofá cama disponível</p>
        <input
          type="number"
          min={1}
          value={hospedes}
          onChange={e => setHospedes(e.target.value)}
          className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#142733] outline-none focus:border-[#e86f4b]"
        />
      </div>

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">
          Qual a quantidade de banheiros? <span className="text-[#e86f4b]">*</span>
        </p>
        <p className="text-xs text-[#e86f4b] mb-2">Banheiros sociais (não incluir os das suítes)</p>
        <input
          type="number"
          min={1}
          value={banheiros}
          onChange={e => setBanheiros(e.target.value)}
          className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#142733] outline-none focus:border-[#e86f4b]"
        />
      </div>

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-2">
          Qual a quantidade de quartos? <span className="text-[#e86f4b]">*</span>
        </p>
        <input
          type="number"
          min={1}
          max={10}
          value={quartos}
          onChange={e => setQuartos(e.target.value)}
          className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#142733] outline-none focus:border-[#e86f4b]"
        />
      </div>

      {Array.from({ length: qtdQuartos }).map((_, qi) => {
        const q = quartoData[qi]
        const checkedBeds = BED_CONDITIONALS.filter(b => q.selected.includes(b.label))
        return (
          <div key={qi} className="flex flex-col gap-4 border-t border-[#f3f4f6] pt-4">
            <p className="text-sm font-bold text-[#142733]">Quarto {qi + 1}</p>

            <CheckboxGrid
              items={QUARTO_AMENITIES}
              selected={q.selected}
              onToggle={item => toggleItem(qi, item)}
            />

            {checkedBeds.map(bed => (
              <div key={bed.label} className="flex flex-col gap-3">
                {bed.hasQty && (
                  <div>
                    <p className="text-sm font-semibold text-[#142733] mb-1">
                      Quantas {bed.label.toLowerCase()}? <span className="text-[#e86f4b]">*</span>
                    </p>
                    <input
                      type="text"
                      placeholder="Ex: 1, 2, 3..."
                      value={q.bedQty[bed.label] || ''}
                      onChange={e => setField(qi, 'bedQty', bed.label, e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af]"
                    />
                  </div>
                )}
                {bed.hasColchao && (
                  <div className="flex flex-col gap-3 rounded-2xl border border-[#e5e7eb] bg-[#fafafa] p-4">
                    <p className="text-xs font-semibold text-[#e86f4b] uppercase tracking-wide">Colchão no chão</p>
                    <div>
                      <p className="text-sm font-semibold text-[#142733] mb-1">
                        Tipo de colchão no chão <span className="text-[#e86f4b]">*</span>
                      </p>
                      <div className="relative">
                        <select
                          value={q.bedTipo[bed.label] || ''}
                          onChange={e => setField(qi, 'bedTipo', bed.label, e.target.value)}
                          className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#6b7280] outline-none appearance-none bg-white focus:border-[#e86f4b] cursor-pointer"
                        >
                          <option value="">Selecione o tipo</option>
                          {TIPO_COLCHAO.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]">▾</div>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#142733] mb-1">
                        Quantidade de colchões no chão <span className="text-[#e86f4b]">*</span>
                      </p>
                      <input
                        type="text"
                        placeholder="Ex: 1, 2, 3..."
                        value={q.bedQtdColchoes[bed.label] || ''}
                        onChange={e => setField(qi, 'bedQtdColchoes', bed.label, e.target.value)}
                        className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af] bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )
      })}

      <div className="border-t border-[#f3f4f6] pt-4">
        <p className="text-sm font-semibold text-[#142733] mb-3">
          Itens dos banheiros <span className="text-[#e86f4b]">*</span>
        </p>
        <CheckboxGrid
          items={ITENS_BANHEIRO}
          selected={itensBanheiro}
          onToggle={item => toggleCheck(setItensBanheiro, item)}
        />
      </div>

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-3">
          Itens da área de serviço <span className="text-[#e86f4b]">*</span>
        </p>
        <CheckboxGrid
          items={ITENS_SERVICO}
          selected={itensServico}
          onToggle={item => toggleCheck(setItensServico, item)}
        />
      </div>

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-3">
          Itens da área de crianças
        </p>
        <CheckboxGrid
          items={ITENS_CRIANCAS}
          selected={itensCriancas}
          onToggle={item => toggleCheck(setItensCriancas, item)}
        />
      </div>

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-3">
          Acessibilidade no imóvel? <span className="text-[#e86f4b]">*</span>
        </p>
        <CheckboxGrid
          items={ITENS_ACESSIBILIDADE}
          selected={acessibilidade}
          onToggle={item => toggleCheck(setAcessibilidade, item)}
        />
      </div>
    </div>
  )
}

function DiferenciaisForm() {
  const opcoes = [
    'Frente à praia', 'Praia',
    'Vista para praia', 'Acesso à praia',
    'Vista para o jardim', 'Lago',
    'Frente para o lago', 'Acesso ao lago',
    'Vista para o lago', 'Vista para montanha',
    'Vista para a cidade', 'Centro da cidade',
    'Rural', 'Lavanderia nas proximidades (Pago à parte)',
    'Aceita pet', '',
  ]
  const [selecionados, setSelecionados] = useState<string[]>([])
  const [taxaPet, setTaxaPet] = useState('')
  const [descricao, setDescricao] = useState('')
  const [pontos, setPontos] = useState('')

  function toggle(o: string) {
    if (!o) return
    setSelecionados(prev => prev.includes(o) ? prev.filter(x => x !== o) : [...prev, o])
  }

  const MIN_CHARS = 10

  return (
    <div className="flex flex-col gap-5">
      {/* Diferenciais grid */}
      <div>
        <p className="text-sm font-semibold text-[#142733] mb-3">
          Selecione os diferenciais <span className="text-[#e86f4b]">*</span>
        </p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          {opcoes.map((o, i) => (
            <label key={i} className={`flex items-start gap-2 cursor-pointer ${!o ? 'pointer-events-none' : ''}`} onClick={() => toggle(o)}>
              {o ? (
                <>
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    selecionados.includes(o) ? 'bg-[#e86f4b] border-[#e86f4b]' : 'border-[#d1d5db] bg-white'
                  }`}>
                    {selecionados.includes(o) && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-[#374151] leading-tight">{o}</span>
                </>
              ) : null}
            </label>
          ))}
        </div>

        {selecionados.includes('Aceita pet') && (
          <div className="mt-4">
            <p className="text-sm font-semibold text-[#142733] mb-1">
              Taxa cobrada por pet <span className="text-[#e86f4b]">*</span>
            </p>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#6b7280]">R$</span>
              <input
                type="number"
                min="0"
                value={taxaPet}
                onChange={e => setTaxaPet(e.target.value)}
                placeholder="0,00"
                className="w-full h-12 pl-10 pr-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af]"
              />
            </div>
          </div>
        )}
      </div>

      {/* Descrição */}
      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">
          Conte um pouco mais sobre seus diferenciais <span className="text-[#e86f4b]">*</span>
        </p>
        <p className="text-xs text-[#6b7280] mb-2">
          O que faz seu imóvel se destacar e ser a escolha número um dos hóspedes? Conte-nos sobre os detalhes que encantam os visitantes.
        </p>
        <textarea
          value={descricao}
          onChange={e => setDescricao(e.target.value)}
          placeholder="Descreva os diferenciais que tornam seu imóvel especial..."
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] resize-none placeholder:text-[#9ca3af]"
        />
        <p className={`text-xs text-right mt-1 ${descricao.length >= MIN_CHARS ? 'text-[#16a34a]' : 'text-[#9ca3af]'}`}>
          {descricao.length} / {MIN_CHARS} caracteres mínimos
        </p>
      </div>

      {/* Pontos turísticos */}
      <div>
        <p className="text-sm font-semibold text-[#142733] mb-2">
          Existem pontos turísticos próximo ao seu imóvel? <span className="text-[#e86f4b]">*</span>
        </p>
        <input
          type="text"
          value={pontos}
          onChange={e => setPontos(e.target.value)}
          placeholder="Liste os pontos turísticos próximos ao imóvel..."
          className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af]"
        />
      </div>
    </div>
  )
}

function CheckboxGrid({ items, selected, onToggle }: { items: string[]; selected: string[]; onToggle: (v: string) => void }) {
  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-3">
      {items.map(item => (
        <label key={item} className="flex items-start gap-1.5 cursor-pointer" onClick={() => onToggle(item)}>
          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
            selected.includes(item) ? 'bg-[#e86f4b] border-[#e86f4b]' : 'border-[#d1d5db] bg-white'
          }`}>
            {selected.includes(item) && (
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <span className="text-xs text-[#374151] leading-tight">{item}</span>
        </label>
      ))}
    </div>
  )
}

function EstruturaForm() {
  const [selected, setSelected] = useState<string[]>([])

  const itensSala = [
    'Sem sala', 'TV conectada com serviço de Stream', 'TV a cabo',
    'Lareira', 'Sistema de som', 'Console de jogos (Video game)',
    'Jogos de tabuleiro', 'Ar condicionado', 'Aquecimento',
    'Ventilador portátil', 'Ventilador de teto', 'Luminária / Abajur',
    'Sofá', 'Sofá cama', 'Mesa de jantar',
  ]

  const itensCozinha = [
    'Assadeiras', 'Utensílios de churrasco', 'Liquidificador',
    'Café da manhã', 'Utensílio de café', 'Utensílios de cozinha',
    'Mesa de jantar', 'Pratos e talheres', 'Máquina de lavar louças',
    'Freezer', 'Máquina de gelo', 'Chaleira',
    'Microondas', 'Frigobar (Mini geladeira)', 'Forno',
    'Geladeira', 'Panela elétrica', 'Taças de vinho',
    'Panelas comuns', 'Cafeteira de cápsula', 'Cafeteira elétrica',
    'Chaleira elétrica', 'Sanduicheira', 'Fogão ou cooktop',
    'Airfryer', 'Panos de prato', 'Toalha de mesa e Jogo americano',
    'Filtro de água',
  ]

  function toggle(v: string) {
    setSelected(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v])
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-4 flex flex-col gap-4">
        <div>
          <p className="text-sm font-bold text-[#142733] mb-3">
            Itens da Sala <span className="text-[#e86f4b]">*</span>
          </p>
          <CheckboxGrid items={itensSala} selected={selected} onToggle={toggle} />
        </div>

        <div className="h-px bg-[#f3f4f6]" />

        <div>
          <p className="text-sm font-bold text-[#142733] mb-3">
            Itens da Cozinha/Sala de Jantar <span className="text-[#e86f4b]">*</span>
          </p>
          <CheckboxGrid items={itensCozinha} selected={selected} onToggle={toggle} />
        </div>
      </div>
    </div>
  )
}

function EntradaForm() {
  const [instrucoes, setInstrucoes] = useState('')
  const [senhaEntrada, setSenhaEntrada] = useState('')
  const [nomeReceptor, setNomeReceptor] = useState('')
  const [observacoes, setObservacoes] = useState('')
  const [wifi, setWifi] = useState('')
  const [wifiUsuario, setWifiUsuario] = useState('')
  const [wifiSenha, setWifiSenha] = useState('')
  const [voltagem, setVoltagem] = useState('')
  const [taxaLimpeza, setTaxaLimpeza] = useState('')
  const [valorLimpeza, setValorLimpeza] = useState('')
  const [colchaoExtra, setColchaoExtra] = useState('')
  const [qtdColchoesOferecer, setQtdColchoesOferecer] = useState('0')
  const [qtdColchoesAceitar, setQtdColchoesAceitar] = useState('0')
  const [visitas, setVisitas] = useState('')
  const [regraLixo, setRegraLixo] = useState('')
  const [descricaoLixo, setDescricaoLixo] = useState('')

  const tiposEntrada = [
    'Chave física',
    'Caixa de chaves (lockbox)',
    'Cofre com código',
    'Entrada digital / Senha',
    'Porteiro / Recepcionista',
    'Outros',
  ]
  const REQUER_SENHA = ['Caixa de chaves (lockbox)', 'Cofre com código', 'Entrada digital / Senha']
  const REQUER_RECEPTOR = ['Porteiro / Recepcionista']

  const tiposVoltagem = ['110V', '220V', 'Bivolt (110V e 220V)']

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">
          Quais as instruções de entrada? <span className="text-[#e86f4b]">*</span>
        </p>
        <div className="relative">
          <select
            value={instrucoes}
            onChange={e => setInstrucoes(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#6b7280] outline-none appearance-none bg-white focus:border-[#e86f4b] cursor-pointer"
          >
            <option value="">Selecione</option>
            {tiposEntrada.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]">▾</div>
        </div>
      </div>

      {REQUER_SENHA.includes(instrucoes) && (
        <div>
          <p className="text-sm font-semibold text-[#142733] mb-1">
            Senha / código de acesso <span className="text-[#e86f4b]">*</span>
          </p>
          <input
            type="text"
            placeholder="Ex: 1234"
            value={senhaEntrada}
            onChange={e => setSenhaEntrada(e.target.value)}
            required
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af]"
          />
        </div>
      )}

      {REQUER_RECEPTOR.includes(instrucoes) && (
        <div>
          <p className="text-sm font-semibold text-[#142733] mb-1">
            Nome de quem vai receber o hóspede <span className="text-[#e86f4b]">*</span>
          </p>
          <input
            type="text"
            placeholder="Ex: João Silva"
            value={nomeReceptor}
            onChange={e => setNomeReceptor(e.target.value)}
            required
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af]"
          />
        </div>
      )}

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">
          Observações do checkin <span className="text-[#e86f4b]">*</span>
        </p>
        <textarea
          value={observacoes}
          onChange={e => setObservacoes(e.target.value)}
          placeholder="Informações adicionais sobre o check-in..."
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af] resize-none"
        />
      </div>

      <RadioGroup label="Possui Internet Wi-fi?" value={wifi} onChange={setWifi} />

      {wifi === 'sim' && (
        <>
          <div>
            <p className="text-sm font-semibold text-[#142733] mb-1">
              Usuário da rede Wi-fi <span className="text-[#e86f4b]">*</span>
            </p>
            <input
              type="text"
              placeholder="Ex: NomeRede123"
              value={wifiUsuario}
              onChange={e => setWifiUsuario(e.target.value)}
              required
              className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af]"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#142733] mb-1">
              Senha do Wi-fi <span className="text-[#e86f4b]">*</span>
            </p>
            <input
              type="text"
              placeholder="Ex: senha@123"
              value={wifiSenha}
              onChange={e => setWifiSenha(e.target.value)}
              required
              className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af]"
            />
          </div>
        </>
      )}

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">
          Voltagem das tomadas <span className="text-[#e86f4b]">*</span>
        </p>
        <div className="relative">
          <select
            value={voltagem}
            onChange={e => setVoltagem(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#6b7280] outline-none appearance-none bg-white focus:border-[#e86f4b] cursor-pointer"
          >
            <option value="">Selecione</option>
            {tiposVoltagem.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]">▾</div>
        </div>
      </div>

      <RadioGroup label="Possui taxa de limpeza?" value={taxaLimpeza} onChange={setTaxaLimpeza} />

      {taxaLimpeza === 'sim' && (
        <div>
          <p className="text-sm font-semibold text-[#142733] mb-1">
            Valor da taxa de limpeza <span className="text-[#e86f4b]">*</span>
          </p>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#6b7280]">R$</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={valorLimpeza}
              onChange={e => setValorLimpeza(e.target.value)}
              placeholder="0,00"
              className="w-full h-12 pl-10 pr-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af]"
            />
          </div>
        </div>
      )}

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">
          Além da capacidade da casa com inclusão de novos colchões ou com hóspede levando colchão é possível aceitar mais hóspedes? <span className="text-[#e86f4b]">*</span>
        </p>
        <p className="text-xs text-[#e86f4b] mb-2">
          Pense que pode ser um diferencial na baixa temporada e na alta temporada podemos cobrar um valor extra.
        </p>
        <div className="flex flex-col gap-2">
          {['Sim', 'Não'].map(v => {
            const val = v === 'Sim' ? 'sim' : 'nao'
            return (
              <label key={v} className="flex items-center gap-2 cursor-pointer">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${colchaoExtra === val ? 'border-[#e86f4b]' : 'border-[#d1d5db]'}`}
                  onClick={() => setColchaoExtra(val)}
                >
                  {colchaoExtra === val && <div className="w-2.5 h-2.5 rounded-full bg-[#e86f4b]" />}
                </div>
                <span className="text-sm text-[#374151]">{v}</span>
              </label>
            )
          })}
        </div>
      </div>

      {colchaoExtra === 'sim' && (
        <div>
          <p className="text-sm font-semibold text-[#142733] mb-1">
            Quantos hóspedes você consegue oferecer colchões? <span className="text-[#e86f4b]">*</span>
          </p>
          <input
            type="number"
            min="0"
            max="50"
            value={qtdColchoesOferecer}
            onChange={e => setQtdColchoesOferecer(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b]"
          />
          <p className="text-xs text-[#9ca3af] mt-1">Máximo: 50 hóspedes</p>
        </div>
      )}

      <div>
        <p className="text-sm font-semibold text-[#142733] mb-1">
          Quantos hóspedes levando colchão podem ser aceitos no espaço? <span className="text-[#e86f4b]">*</span>
        </p>
        <input
          type="number"
          min="0"
          max="50"
          value={qtdColchoesAceitar}
          onChange={e => setQtdColchoesAceitar(e.target.value)}
          className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b]"
        />
        <p className="text-xs text-[#9ca3af] mt-1">Máximo: 50 hóspedes</p>
      </div>

      <RadioGroup label="Visitas são permitidas?" value={visitas} onChange={setVisitas} />

      <RadioGroup label="Há regras específicas para o lixo?" value={regraLixo} onChange={setRegraLixo} />

      {regraLixo === 'sim' && (
        <div>
          <p className="text-sm font-semibold text-[#142733] mb-1">
            Descreva as regras para o lixo <span className="text-[#e86f4b]">*</span>
          </p>
          <textarea
            value={descricaoLixo}
            onChange={e => setDescricaoLixo(e.target.value)}
            placeholder="Ex: Separe o lixo reciclável do orgânico. A coleta acontece às terças e quintas..."
            rows={4}
            required
            className="w-full px-4 py-3 rounded-xl border border-[#e5e7eb] text-sm text-[#374151] outline-none focus:border-[#e86f4b] placeholder:text-[#9ca3af] resize-none"
          />
        </div>
      )}
    </div>
  )
}

function GenericForm({ stepTitle }: { stepTitle: string }) {
  return (
    <div className="py-8 text-center text-sm text-[#6b7280]">
      Formulário de "{stepTitle}" em construção.
    </div>
  )
}

// ─── Success modal ────────────────────────────────────────────────────────────

function SuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ maxWidth: 430, left: '50%', transform: 'translateX(-50%)' }}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-3xl p-6 text-center shadow-xl">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f3f4f6] cursor-pointer">
          <X size={18} className="text-[#6b7280]" />
        </button>
        <div className="w-14 h-14 rounded-full bg-[#fdf3ef] flex items-center justify-center mx-auto mb-4">
          <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
            <path d="M2 10L10 18L26 2" stroke="#e86f4b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-[#142733] mb-2">Cadastro recebido com sucesso</h3>
        <p className="text-sm text-[#6b7280]">
          Nosso time está avaliando as informações enviadas e retornará o contato em breve.
        </p>
      </div>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function PropriedadeEmProcessoPage() {
  const navigate = useNavigate()
  const [steps, setSteps] = useState<Step[]>(INITIAL_STEPS)
  const [activeStep, setActiveStep] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const completed = steps.filter(s => s.status === 'complete').length
  const total = steps.length
  const pct = Math.round((completed / total) * 100)
  const allDone = completed === total

  function openStep(step: Step) {
    if (step.status === 'locked') return
    setActiveStep(step.id)
  }

  function closeModal() { setActiveStep(null) }

  function saveStep() {
    setSteps(prev => {
      const idx = prev.findIndex(s => s.id === activeStep)
      if (idx === -1) return prev
      return prev.map((s, i) => {
        if (i === idx) return { ...s, status: 'complete' as StepStatus }
        if (i === idx + 1 && s.status === 'locked') return { ...s, status: 'pending' as StepStatus }
        return s
      })
    })
    setActiveStep(null)
  }

  function handleSubmit() {
    setSubmitting(true)
    setTimeout(() => { setSubmitting(false); setSubmitted(true) }, 1500)
  }

  const activeStepData = steps.find(s => s.id === activeStep)

  function renderForm(id: string) {
    if (id === 'sobre') return <SobreForm />
    if (id === 'diferenciais') return <DiferenciaisForm />
    if (id === 'estrutura') return <EstruturaForm />
    if (id === 'calendario') return <CalendarioForm />
    if (id === 'regras') return <RegrasForm />
    if (id === 'quartos') return <QuartosForm />
    if (id === 'entrada') return <EntradaForm />
    return <GenericForm stepTitle={steps.find(s => s.id === id)?.title ?? ''} />
  }

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      {/* Dark logo header */}
      <AppHeader showLogo />

      {/* Back link */}
      <div className="flex items-center px-4 pt-4 pb-2">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-[#142733] cursor-pointer"
        >
          <ChevronLeft size={18} strokeWidth={2} />
          <span className="text-sm font-medium">Voltar</span>
        </button>
      </div>

      <div className="px-4 pb-32 flex flex-col gap-4">
        {/* Property identity card */}
        <div className="flex items-center gap-3 p-4 bg-white border border-[#f3f4f6] rounded-2xl shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-[#fdf3ef] flex items-center justify-center flex-shrink-0">
            <Home size={22} className="text-[#e86f4b]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-base font-bold text-[#142733]">Novo Imóvel</p>
            <p className="flex items-center gap-1 text-xs text-[#6b7280] mt-0.5 truncate">
              <MapPin size={11} className="flex-shrink-0" />
              Avenida Engenheiro Heitor Antô..
            </p>
            <span className="inline-block mt-1.5 text-xs font-semibold text-[#e86f4b] bg-[#fdf3ef] px-2.5 py-0.5 rounded-full">
              Em processo
            </span>
          </div>
        </div>

        {/* Progress card */}
        <div className="bg-white border border-[#f3f4f6] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#fdf3ef] flex items-center justify-center flex-shrink-0">
              {allDone
                ? <CheckCircle2 size={22} className="text-[#e86f4b]" />
                : <Star size={22} className="text-[#e86f4b]" />
              }
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-[#142733]">
                {allDone ? 'Tudo pronto!' : 'Complete seu cadastro'}
              </p>
              <p className="text-xs text-[#6b7280]">{completed} de {total} etapas concluídas</p>
            </div>
            <span className="text-2xl font-bold text-[#e86f4b]">{pct}%</span>
          </div>
          <div className="mt-3 h-1.5 bg-[#f3f4f6] rounded-full overflow-hidden">
            <div className="h-full bg-[#e86f4b] rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {/* Congratulations banner — 100% */}
        {allDone && (
          <div className="flex items-start gap-3 p-4 bg-[#fdf3ef] rounded-2xl border border-[#f5c6b5]">
            <Info size={18} className="text-[#e86f4b] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#142733]">Parabéns!</p>
              <p className="text-xs text-[#6b7280] mt-0.5">
                Todas as etapas foram preenchidas. Ative sua propriedade para iniciar o processo de verificação.
              </p>
            </div>
          </div>
        )}

        {/* Acompanhar Progresso */}
        <button className="w-full h-12 flex items-center justify-center gap-2 bg-white border border-[#f3f4f6] rounded-2xl text-sm font-semibold text-[#142733] shadow-sm cursor-pointer">
          <ClipboardList size={18} className="text-[#6b7280]" />
          Acompanhar Progresso
        </button>

        {/* Steps section */}
        {!allDone && (
          <h2 className="text-base font-bold text-[#142733]">Etapas do Cadastro</h2>
        )}
        <div className="flex flex-col gap-2">
          {steps.map(step => (
            <button
              key={step.id}
              onClick={() => openStep(step)}
              disabled={step.status === 'locked'}
              className={`w-full flex items-center gap-3 p-4 bg-white border rounded-2xl text-left transition-all ${
                step.status === 'locked'
                  ? 'border-[#f3f4f6] cursor-not-allowed'
                  : 'border-[#f3f4f6] cursor-pointer active:scale-[0.99]'
              }`}
            >
              <StepIcon step={step} />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${step.status === 'locked' ? 'text-[#9ca3af]' : 'text-[#142733]'}`}>
                  {step.title}
                </p>
                <p className="text-xs text-[#9ca3af] truncate">{step.subtitle}</p>
              </div>
              <StatusBadge status={step.status} />
              {step.status === 'complete' && (
                <ChevronRight size={16} className="text-[#9ca3af] flex-shrink-0 ml-1" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Fixed bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 pb-6 pt-3 bg-white border-t border-[#f3f4f6]">
        {allDone ? (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full h-14 rounded-2xl bg-[#e86f4b] text-white font-bold text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
          >
            {submitting ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                Enviar imóvel para análise
              </>
            )}
          </button>
        ) : (
          <button disabled className="w-full h-14 rounded-2xl bg-[#e86f4b] text-white font-bold text-base opacity-50 cursor-not-allowed">
            Complete todas as etapas ({completed}/{total})
          </button>
        )}
      </div>

      {/* Step modals */}
      {activeStep && activeStepData && (
        <ModalShell title={activeStepData.title} onClose={closeModal} onSave={saveStep}>
          {renderForm(activeStep)}
        </ModalShell>
      )}

      {/* Success modal */}
      {submitted && <SuccessModal onClose={() => navigate('/app/inicio')} />}
    </div>
  )
}
