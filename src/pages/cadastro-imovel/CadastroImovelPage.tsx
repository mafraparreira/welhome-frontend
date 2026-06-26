import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, MapPin, Home } from 'lucide-react'
import Input from '../../components/shared/Input'
import Button from '../../components/shared/Button'

export default function CadastroImovelPage() {
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [cep, setCep] = useState('')
  const [endereco, setEndereco] = useState('')
  const [numero, setNumero] = useState('')
  const [loading, setLoading] = useState(false)

  function handleCepChange(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 8)
    const masked = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits
    setCep(masked)
  }

  function submit() {
    if (!nome.trim() || !cep || !endereco.trim()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/app/propriedade/1/processo')
    }, 1000)
  }

  const canSubmit = nome.trim() && cep.length >= 9 && endereco.trim()

  return (
    <div className="flex flex-col min-h-dvh bg-midnight overflow-hidden">
      {/* Hero background */}
      <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 pb-16">
        <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
          <Home size={30} className="text-coral" />
        </div>
        <p className="text-white/50 text-sm text-center">
          Preencha os dados do seu imóvel
        </p>
      </div>

      {/* Sliding form overlay */}
      <div className="animate-slide-up bg-white rounded-t-[28px] px-4 pt-5 pb-10 flex flex-col gap-6">
        {/* Handle bar */}
        <div className="w-10 h-1 rounded-full bg-[#e5e7eb] mx-auto -mt-1" />

        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-midnight cursor-pointer"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
            <span className="text-sm font-semibold">Voltar</span>
          </button>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-midnight">Adicionar imóvel</h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Preencha as informações básicas para começar
          </p>
        </div>

        <form onSubmit={e => { e.preventDefault(); submit() }} className="flex flex-col gap-5">
          <Input
            label="Nome do imóvel"
            placeholder="Ex: Casa na Praia"
            value={nome}
            onChange={e => setNome(e.target.value)}
            required
          />

          <div>
            <label className="text-sm font-semibold text-midnight mb-1.5 block">
              CEP <span className="text-coral">*</span>
            </label>
            <div className="relative">
              <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
              <input
                type="text"
                inputMode="numeric"
                placeholder="00000-000"
                value={cep}
                onChange={e => handleCepChange(e.target.value)}
                className="w-full h-12 pl-10 pr-4 rounded-xl border border-[#e5e7eb] text-sm text-midnight placeholder-[#9ca3af] outline-none focus:border-coral focus:ring-2 focus:ring-coral-light"
              />
            </div>
          </div>

          <Input
            label="Endereço"
            placeholder="Rua, Avenida..."
            value={endereco}
            onChange={e => setEndereco(e.target.value)}
            required
          />

          <Input
            label="Número"
            placeholder="Ex: 123"
            value={numero}
            onChange={e => setNumero(e.target.value)}
          />

          <Button
            type="submit"
            fullWidth
            loading={loading}
            disabled={!canSubmit}
            className="mt-2"
          >
            Criar imóvel
          </Button>
        </form>
      </div>
    </div>
  )
}
