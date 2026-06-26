import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, ChevronDown,
  Megaphone, Wrench, Users, Calendar, Check, FileText,
} from 'lucide-react'
import WelhomeLogo from '../../components/shared/WelhomeLogo'
import Button from '../../components/shared/Button'

type Step = 'property' | 'subject' | 'description' | 'reservation' | 'done'

const GRID_SUBJECTS = [
  {
    key: 'anuncio',
    Icon: Megaphone,
    title: 'Anúncio e performance',
    desc: 'Resultados, descrição, fotos, repasse e contrato',
  },
  {
    key: 'imovel',
    Icon: Wrench,
    title: 'Problema no imóvel',
    desc: 'Manutenção, limpeza, energia, água e acesso',
  },
  {
    key: 'hospede',
    Icon: Users,
    title: 'Sobre um hóspede',
    desc: 'Comportamento, mau uso, ocupação e danos',
  },
  {
    key: 'reserva',
    Icon: Calendar,
    title: 'Reserva',
    desc: 'Check-in, check-out, datas, acesso e instrução',
  },
]

const ANUNCIO_THEMES = [
  {
    key: 'performance',
    title: 'Performance e resultados',
    desc: 'Ocupação, receita, comparativos e metas',
  },
  {
    key: 'descricao',
    title: 'Descrição, fotos e informações',
    desc: 'Atualização de conteúdo, imagens e detalhes do anúncio',
  },
  {
    key: 'repasse',
    title: 'Repasse',
    desc: 'Valores, datas de pagamento e extrato financeiro',
  },
  {
    key: 'contrato',
    title: 'Dúvida sobre contrato',
    desc: 'Cláusulas, renovação, rescisão e termos do contrato',
  },
]

interface Property {
  id: string
  dropdownLabel: string
  name: string
  code: string
  status: string
  activationDate: string
  promocode: string
  ownerName: string
  ownerPhone: string
  ownerEmail: string
  manager: string
}

const PROPERTIES: Property[] = [
  {
    id: '1',
    dropdownLabel: 'Apto em Iguaba passos da Praia Lagoa de Araruama – 1746',
    name: 'Apto em Iguaba passos da Praia Lagoa de Araruama',
    code: '1746',
    status: 'Ativo',
    activationDate: '–',
    promocode: '12345',
    ownerName: 'Fernando Matos',
    ownerPhone: '(11)99946-1275',
    ownerEmail: 'fgmatos@yahoo.com.br',
    manager: 'Ayran Andrade Sampaio',
  },
  {
    id: '2',
    dropdownLabel: 'Casa em Ubatuba – Centro – 2031',
    name: 'Casa em Ubatuba – Centro',
    code: '2031',
    status: 'Ativo',
    activationDate: '15/03/2025',
    promocode: '67890',
    ownerName: 'Maria Silva',
    ownerPhone: '(11)99999-0000',
    ownerEmail: 'maria@email.com',
    manager: 'João Santos',
  },
]

interface Reservation {
  id: string
  guest: string
  from: string
  to: string
  nights: number
  guests: number
  code: string
  platform: string
  status: string
  days: number[]
}

const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: '1',
    guest: 'John Doe',
    from: '15 de jan.',
    to: '20 de jan.',
    nights: 5,
    guests: 1,
    code: 'HM2YCXPQRP',
    platform: 'airbnb',
    status: 'confirmed',
    days: [15, 16, 17, 18, 19, 20],
  },
  {
    id: '2',
    guest: 'Jane Doe',
    from: '20 de jan.',
    to: '24 de jan.',
    nights: 4,
    guests: 2,
    code: 'HM9K2FWYBW',
    platform: 'airbnb',
    status: 'confirmed',
    days: [20, 21, 22, 23, 24],
  },
]

const MONTHS = [
  'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
  'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro',
]

function calendarCells(year: number, month: number): (number | null)[] {
  const firstDay = new Date(year, month, 1).getDay()
  const total    = new Date(year, month + 1, 0).getDate()
  const cells: (number | null)[] = Array(firstDay).fill(null)
  for (let d = 1; d <= total; d++) cells.push(d)
  return cells
}

function fmtDate(d: Date) {
  return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-[#f3f4f6] last:border-0">
      <span className="text-sm text-[#9ca3af]">{label}</span>
      <span className="text-sm text-[#142733] font-medium text-right max-w-[55%]">{value}</span>
    </div>
  )
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-bold text-[#e86f4b] uppercase tracking-wide pt-3 pb-1">
      {children}
    </p>
  )
}

function BottomActions({
  onCancel, onContinue, disabled, continueLabel = 'Continuar',
}: {
  onCancel: () => void
  onContinue: () => void
  disabled?: boolean
  continueLabel?: string
}) {
  return (
    <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-[#e5e7eb] px-4 py-3 z-40">
      <div className="flex gap-3">
        <Button variant="outline" fullWidth onClick={onCancel}>Cancelar</Button>
        <Button fullWidth disabled={disabled} onClick={onContinue}>{continueLabel}</Button>
      </div>
    </div>
  )
}

export default function ChatNovaConversa() {
  const navigate = useNavigate()
  const [step, setStep]                       = useState<Step>('property')
  const [propertyId, setPropertyId]           = useState('')
  const [subject, setSubject]                 = useState('')
  const [theme, setTheme]                     = useState('')
  const [description, setDescription]         = useState('')
  const [calYear, setCalYear]                 = useState(2026)
  const [calMonth, setCalMonth]               = useState(0)
  const [selectedReservationId, setSelectedReservationId] = useState('')
  const [ticketNum]                           = useState(() => `#${Math.floor(Math.random() * 90000) + 10000}`)

  const property         = PROPERTIES.find(p => p.id === propertyId)
  const needsReservation = true

  const subjectLabel = subject === 'anuncio' && theme
    ? (ANUNCIO_THEMES.find(t => t.key === theme)?.title ?? subject)
    : (GRID_SUBJECTS.find(s => s.key === subject)?.title ?? subject)

  const goNext = () => {
    if (step === 'property')         setStep('subject')
    else if (step === 'subject')     setStep('description')
    else if (step === 'description') setStep(needsReservation ? 'reservation' : 'done')
    else if (step === 'reservation') setStep('done')
  }

  const goBack = () => {
    if (step === 'property')         navigate('/app/chat')
    else if (step === 'subject')     setStep('property')
    else if (step === 'description') setStep('subject')
    else if (step === 'reservation') setStep('description')
  }

  const totalSteps = needsReservation ? 4 : 3
  const stepIndex: Record<Step, number> = {
    property: 1, subject: 2, description: 3, reservation: 4, done: totalSteps,
  }

  const Header = () => (
    <header className="bg-[#142733] h-14 flex items-center justify-center flex-shrink-0">
      <WelhomeLogo size="sm" inverted />
    </header>
  )

  const ProgressBar = () => (
    <div className="h-1 bg-[#e5e7eb] flex-shrink-0">
      <div
        className="h-full bg-[#e86f4b] transition-all duration-300"
        style={{ width: `${(stepIndex[step] / totalSteps) * 100}%` }}
      />
    </div>
  )

  /* ── DONE ──────────────────────────────────────────────────── */
  if (step === 'done') {
    const selectedRes = MOCK_RESERVATIONS.find(r => r.id === selectedReservationId)
    const rows = [
      { label: 'IMÓVEL',       value: property?.name ?? '—' },
      { label: 'ANFITRIÃO',    value: property?.manager ?? '—' },
      { label: 'ASSUNTO',      value: subjectLabel },
      ...(selectedRes ? [{ label: 'HÓSPEDE', value: selectedRes.guest }] : []),
      { label: 'N° DO TICKET', value: ticketNum },
      { label: 'DATA',         value: fmtDate(new Date()) },
      { label: 'STATUS',       value: 'confirmado', green: true },
    ]

    return (
      <div className="flex flex-col min-h-dvh bg-white">
        <Header />
        <div className="flex-1 px-4 py-8 flex flex-col gap-6 overflow-y-auto pb-36">
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-full bg-[#dcfce7] flex items-center justify-center">
              <Check size={28} className="text-[#22c55e]" strokeWidth={3} />
            </div>
            <h2 className="text-xl font-bold text-[#142733] mt-1">Ticket enviado!</h2>
          </div>

          <div className="border border-[#e5e7eb] rounded-2xl overflow-hidden">
            {rows.map(row => (
              <div
                key={row.label}
                className="flex items-start justify-between px-4 py-3 border-b border-[#f3f4f6] last:border-0"
              >
                <span className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-wide mt-0.5 w-28 flex-shrink-0">
                  {row.label}
                </span>
                {row.green ? (
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] mt-0.5" />
                    <span className="text-sm font-medium text-[#22c55e]">{row.value}</span>
                  </div>
                ) : (
                  <span className="text-sm font-medium text-[#142733] text-right flex-1">
                    {row.value}
                  </span>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate('/app/chat/1')}
            className="text-center text-sm font-semibold text-[#e86f4b]"
          >
            Abrir no suporte
          </button>

          <Button fullWidth onClick={() => navigate('/app/chat')}>
            Voltar ao início
          </Button>
        </div>
      </div>
    )
  }

  /* ── RESERVATION ───────────────────────────────────────────── */
  if (step === 'reservation') {
    const cells = calendarCells(calYear, calMonth)
    const occupiedDays = new Set(MOCK_RESERVATIONS.flatMap(r => r.days))

    const prevMonth = () => {
      if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1) }
      else setCalMonth(m => m - 1)
    }
    const nextMonth = () => {
      if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1) }
      else setCalMonth(m => m + 1)
    }

    return (
      <div className="flex flex-col min-h-dvh bg-white">
        <Header />
        <ProgressBar />

        <div className="flex-1 overflow-y-auto px-4 pt-5 pb-36 flex flex-col gap-5">
          <button onClick={goBack} className="flex items-center gap-1 text-[#142733] cursor-pointer self-start">
            <ChevronLeft size={20} />
            <span className="text-sm font-medium">Voltar</span>
          </button>

          <div>
            <h1 className="text-2xl font-bold text-[#142733]">Sobre qual reserva?</h1>
            <p className="text-sm text-[#6b7280] mt-1">Selecione no calendário ou na lista abaixo</p>
          </div>

          {/* Calendário */}
          <div className="border border-[#e5e7eb] rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#e5e7eb]">
              <button onClick={prevMonth} className="w-8 h-8 flex items-center justify-center text-[#6b7280] cursor-pointer">
                <ChevronLeft size={18} />
              </button>
              <span className="text-base font-bold text-[#142733]">
                {MONTHS[calMonth]} De {calYear}
              </span>
              <button onClick={nextMonth} className="w-8 h-8 flex items-center justify-center text-[#6b7280] cursor-pointer">
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="grid grid-cols-7 text-center px-3 pt-3">
              {['D','S','T','Q','Q','S','S'].map((d, i) => (
                <span key={i} className="text-xs font-semibold text-[#9ca3af] pb-2">{d}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 text-center px-3 pb-4 gap-y-1">
              {cells.map((day, i) => {
                const highlighted = day !== null && occupiedDays.has(day)
                return (
                  <div
                    key={i}
                    className={`h-9 w-9 mx-auto rounded-full flex items-center justify-center text-sm font-medium ${
                      highlighted
                        ? 'bg-[#e86f4b] text-white'
                        : 'text-[#142733]'
                    }`}
                  >
                    {day ?? ''}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Lista de reservas */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest">
              Reservas do período
            </p>

            {MOCK_RESERVATIONS.map(res => {
              const selected = selectedReservationId === res.id
              return (
                <button
                  key={res.id}
                  onClick={() => setSelectedReservationId(res.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 cursor-pointer transition-colors ${
                    selected ? 'border-[#e86f4b]' : 'border-[#e5e7eb]'
                  }`}
                >
                  <p className="text-sm font-bold text-[#142733]">{res.guest}</p>
                  <p className="text-xs text-[#9ca3af] mt-0.5">
                    {res.from} → {res.to} · {res.nights} noites · {res.guests} hóspede{res.guests > 1 ? 's' : ''}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {[`# ${res.code}`, res.platform, res.status].map(tag => (
                      <span
                        key={tag}
                        className="text-[11px] text-[#6b7280] bg-[#f3f4f6] px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <BottomActions
          onCancel={goBack}
          onContinue={goNext}
          disabled={!selectedReservationId}
          continueLabel="Enviar ticket"
        />
      </div>
    )
  }

  /* ── MAIN STEPS ────────────────────────────────────────────── */
  return (
    <div className="flex flex-col min-h-dvh bg-white">
      <Header />
      <ProgressBar />

      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-36 flex flex-col gap-5">
        <button
          onClick={goBack}
          className="flex items-center gap-1 text-[#142733] cursor-pointer self-start"
        >
          <ChevronLeft size={20} />
          <span className="text-sm font-medium">Voltar</span>
        </button>

        {/* ── PROPERTY ───────────────────────────────────────── */}
        {step === 'property' && (
          <>
            <div>
              <h1 className="text-2xl font-bold text-[#142733]">Olá, NomeUser!</h1>
              <p className="text-sm text-[#6b7280] mt-1">De qual imóvel você precisa falar?</p>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest">
                Selecione o imóvel
              </p>

              <div className="relative">
                <select
                  value={propertyId}
                  onChange={e => setPropertyId(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#e5e7eb] px-4 py-3 pr-10 text-sm bg-white outline-none focus:border-[#e86f4b] cursor-pointer text-[#142733] leading-snug"
                >
                  <option value="">Escolha o imóvel</option>
                  {PROPERTIES.map(p => (
                    <option key={p.id} value={p.id}>{p.dropdownLabel}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9ca3af] pointer-events-none" />
              </div>

              {property && (
                <div className="border border-[#e5e7eb] rounded-2xl overflow-hidden mt-2">
                  <div className="flex items-start justify-between px-4 pt-4 pb-3 border-b border-[#f3f4f6]">
                    <div>
                      <p className="text-sm font-bold text-[#142733] leading-snug">{property.name}</p>
                      <p className="text-xs text-[#9ca3af] mt-0.5">{property.code}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0 ml-3 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                      <span className="text-xs font-medium text-[#22c55e]">{property.status}</span>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <SectionLabel>Imóvel</SectionLabel>
                    <Row label="Data de ativação" value={property.activationDate} />
                    <Row label="Promocode"         value={property.promocode} />

                    <SectionLabel>Proprietário</SectionLabel>
                    <Row label="Nome"     value={property.ownerName} />
                    <Row label="Telefone" value={property.ownerPhone} />
                    <Row label="E-mail"   value={property.ownerEmail} />

                    <SectionLabel>Gestão</SectionLabel>
                    <Row label="Gestor(a) da conta" value={property.manager} />
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* ── SUBJECT ────────────────────────────────────────── */}
        {step === 'subject' && (
          <>
            <div>
              <h1 className="text-2xl font-bold text-[#142733]">Como podemos ajudar?</h1>
              <p className="text-sm text-[#6b7280] mt-1">Selecione o assunto do seu contato</p>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest">
                Qual é o assunto?
              </p>

              <div className="grid grid-cols-2 gap-3">
                {GRID_SUBJECTS.map(({ key, Icon, title, desc }) => {
                  const selected = subject === key
                  return (
                    <button
                      key={key}
                      onClick={() => { setSubject(key); setTheme('') }}
                      className={`flex flex-col gap-2 p-4 rounded-2xl border-2 text-left cursor-pointer transition-colors ${
                        selected ? 'border-[#e86f4b]' : 'border-[#e5e7eb]'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        selected ? 'bg-[#e86f4b]' : 'bg-[#f3f4f6]'
                      }`}>
                        <Icon size={18} className={selected ? 'text-white' : 'text-[#9ca3af]'} />
                      </div>
                      <p className={`text-sm font-bold leading-tight ${
                        selected ? 'text-[#e86f4b]' : 'text-[#142733]'
                      }`}>
                        {title}
                      </p>
                      <p className="text-xs text-[#9ca3af] leading-snug">{desc}</p>
                    </button>
                  )
                })}
              </div>

              {subject === 'anuncio' && (
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest">
                    Qual é o tema?
                  </p>
                  {ANUNCIO_THEMES.map(({ key, title, desc }) => {
                    const selected = theme === key
                    return (
                      <button
                        key={key}
                        onClick={() => setTheme(key)}
                        className={`flex items-start gap-3 px-4 py-3.5 rounded-2xl border-2 text-left cursor-pointer transition-colors ${
                          selected ? 'border-[#e86f4b]' : 'border-[#e5e7eb]'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 transition-colors ${
                          selected ? 'border-[#e86f4b] bg-[#e86f4b]' : 'border-[#d1d5db]'
                        }`} />
                        <div>
                          <p className="text-sm font-semibold text-[#142733] leading-tight">{title}</p>
                          <p className="text-xs text-[#9ca3af] mt-0.5 leading-snug">{desc}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {/* ── DESCRIPTION ────────────────────────────────────── */}
        {step === 'description' && (
          <>
            <div>
              <h1 className="text-2xl font-bold text-[#142733]">Descreva a solicitação</h1>
              <p className="text-sm text-[#6b7280] mt-1">
                Conte os detalhes para direcionarmos ao time certo
              </p>
            </div>

            {/* Chip do assunto selecionado */}
            <div className="self-start flex items-center gap-2 px-3 py-2 border border-[#e86f4b] rounded-full">
              <FileText size={14} className="text-[#e86f4b] flex-shrink-0" />
              <span className="text-sm font-semibold text-[#e86f4b]">{subjectLabel}</span>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest">
                O que aconteceu?
              </p>
              <textarea
                className="w-full h-40 p-4 rounded-xl border border-[#e5e7eb] text-sm text-[#142733] placeholder-[#9ca3af] focus:border-[#e86f4b] outline-none resize-none"
                placeholder="Descreva com o máximo de detalhes possível..."
                value={description}
                onChange={e => setDescription(e.target.value)}
                maxLength={500}
              />
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-[#9ca3af]">Seja específico — isso agiliza o atendimento.</span>
                <span className="text-xs text-[#9ca3af]">{description.length}</span>
              </div>
            </div>
          </>
        )}
      </div>

      <BottomActions
        onCancel={step === 'property' ? () => navigate('/app/chat') : goBack}
        onContinue={goNext}
        disabled={
          (step === 'property'    && !propertyId) ||
          (step === 'subject'     && (!subject || (subject === 'anuncio' && !theme))) ||
          (step === 'description' && description.length < 5)
        }
      />
    </div>
  )
}
