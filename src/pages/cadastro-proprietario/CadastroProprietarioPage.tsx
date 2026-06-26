import { useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { ChevronLeft, Home, MapPin } from 'lucide-react'
import WelhomeLogo from '../../components/shared/WelhomeLogo'
import Button from '../../components/shared/Button'
import Input from '../../components/shared/Input'

export default function CadastroProprietarioPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const isDadosPessoais = location.pathname.includes('dados-pessoais')

  // Step 1 — dados pessoais
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [tipoContrato, setTipoContrato] = useState('')
  const [cpf, setCpf] = useState('')
  const [dataNasc, setDataNasc] = useState('')
  const [telefone, setTelefone] = useState('')

  // Step 2 — endereço
  const [cep, setCep] = useState('')
  const [logradouro, setLogradouro] = useState('')
  const [numero, setNumero] = useState('')
  const [complemento, setComplemento] = useState('')
  const [bairro, setBairro] = useState('')
  const [cidade, setCidade] = useState('')
  const [estado, setEstado] = useState('')

  function handleBack() {
    if (isDadosPessoais) navigate(-1)
    else navigate('/app/cadastro-proprietario/dados-pessoais')
  }

  function handleContinue() {
    if (isDadosPessoais) navigate('/app/cadastro-proprietario/endereco')
    else navigate('/app/propriedade/1/processo')
  }

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      {/* Header */}
      <header className="bg-[#142733] flex items-center justify-center h-16 flex-shrink-0">
        <WelhomeLogo size="sm" inverted />
      </header>

      {/* Progress bar */}
      <div className="h-1 bg-[#e5e7eb]">
        <div
          className="h-full bg-[#e86f4b] transition-all duration-300"
          style={{ width: isDadosPessoais ? '50%' : '100%' }}
        />
      </div>

      <div className="flex flex-col flex-1 px-4 py-5 gap-6 pb-28">
        {/* Back + step indicator */}
        <div className="flex items-center justify-between">
          <button onClick={handleBack} className="flex items-center gap-1 text-[#142733] cursor-pointer">
            <ChevronLeft size={20} strokeWidth={2.5} />
            <span className="text-sm font-semibold">Voltar</span>
          </button>
          <span className="text-xs text-[#9ca3af]">Passo {isDadosPessoais ? 1 : 2} de 2</span>
        </div>

        {/* Step visual */}
        <div className="flex items-center justify-center gap-8">
          {[{ Icon: Home, label: 'Identificação' }, { Icon: MapPin, label: 'Endereço' }].map(({ Icon, label }, i) => {
            const active = isDadosPessoais ? i === 0 : i === 1
            return (
              <div key={label} className="flex flex-col items-center gap-1">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${active ? 'bg-[#e86f4b]' : 'bg-[#f3f4f6] border border-[#e5e7eb]'}`}>
                  <Icon size={20} className={active ? 'text-white' : 'text-[#6b7280]'} />
                </div>
                <span className={`text-xs font-medium ${active ? 'text-[#e86f4b]' : 'text-[#9ca3af]'}`}>{label}</span>
              </div>
            )
          })}
        </div>

        {isDadosPessoais ? (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col items-center gap-2 py-4 bg-[#f9fafb] rounded-2xl">
              <div className="w-14 h-14 rounded-full bg-[#fdf3ef] flex items-center justify-center">
                <Home size={24} className="text-[#e86f4b]" />
              </div>
              <h1 className="text-xl font-bold text-[#142733]">Identificação</h1>
              <p className="text-xs text-[#6b7280]">Seus dados e tipo de contrato</p>
            </div>

            <Input label="Nome completo *" placeholder="Digite seu nome completo" value={nome} onChange={e => setNome(e.target.value)} />
            <Input label="Email *" type="email" placeholder="user@exemplo.com" value={email} onChange={e => setEmail(e.target.value)} />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-[#142733]">Tipo de contrato <span className="text-[#e86f4b]">*</span></label>
              <select
                className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] text-sm text-[#142733] bg-white outline-none focus:border-[#e86f4b]"
                value={tipoContrato}
                onChange={e => setTipoContrato(e.target.value)}
              >
                <option value="">Selecione o tipo de contrato</option>
                <option value="pf">Pessoa Física</option>
                <option value="pj">Pessoa Jurídica</option>
              </select>
            </div>

            <Input label="CPF *" placeholder="000.000.000-00" value={cpf} onChange={e => setCpf(e.target.value)} />
            <Input label="Data de nascimento *" type="date" value={dataNasc} onChange={e => setDataNasc(e.target.value)} />
            <Input label="Telefone *" type="tel" placeholder="(11) 99999-9999" value={telefone} onChange={e => setTelefone(e.target.value)} />
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col items-center gap-2 py-4 bg-[#f9fafb] rounded-2xl">
              <div className="w-14 h-14 rounded-full bg-[#fdf3ef] flex items-center justify-center">
                <MapPin size={24} className="text-[#e86f4b]" />
              </div>
              <h1 className="text-xl font-bold text-[#142733]">Endereço</h1>
              <p className="text-xs text-[#6b7280]">Endereço do proprietário</p>
            </div>

            <Input label="CEP *" placeholder="00000-000" value={cep} onChange={e => setCep(e.target.value)} />
            <Input label="Logradouro *" placeholder="Rua, Avenida..." value={logradouro} onChange={e => setLogradouro(e.target.value)} />
            <div className="flex gap-3">
              <div className="w-28 flex-shrink-0">
                <Input label="Número *" placeholder="Nº" value={numero} onChange={e => setNumero(e.target.value)} />
              </div>
              <div className="flex-1">
                <Input label="Complemento" placeholder="Apto, Bloco..." value={complemento} onChange={e => setComplemento(e.target.value)} />
              </div>
            </div>
            <Input label="Bairro *" placeholder="Bairro" value={bairro} onChange={e => setBairro(e.target.value)} />
            <div className="flex gap-3">
              <div className="flex-1">
                <Input label="Cidade *" placeholder="Cidade" value={cidade} onChange={e => setCidade(e.target.value)} />
              </div>
              <div className="w-24 flex-shrink-0">
                <Input label="Estado *" placeholder="UF" value={estado} onChange={e => setEstado(e.target.value)} maxLength={2} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom buttons */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 pb-6 pt-3 bg-white border-t border-[#e5e7eb] flex gap-3">
        <Button variant="outline" fullWidth onClick={() => navigate('/app/inicio')}>Cancelar</Button>
        <Button fullWidth onClick={handleContinue}>Continuar</Button>
      </div>
    </div>
  )
}
