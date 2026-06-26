import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Input from '../../components/shared/Input'
import Button from '../../components/shared/Button'
import logoWelhome from '../../assets/logo-welhome.svg'

export default function CreateAccountPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmaSenha, setConfirmaSenha] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function submit() {
    if (senha !== confirmaSenha) {
      setError('As senhas não coincidem.')
      return
    }
    setError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/app/inicio')
    }, 1000)
  }

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      <div className="flex-1 flex flex-col justify-center px-6 py-10">
        <div className="flex flex-col items-center mb-8">
          <img src={logoWelhome} alt="Welhome" className="h-6 mb-2" />
          <h1 className="text-sm font-bold text-[#142733] text-center">
            vamos começar essa jornada
          </h1>
        </div>

        <form onSubmit={e => { e.preventDefault(); submit() }} className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="seu@email.com.br"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
          />

          <Input
            label="Senha"
            type="password"
            placeholder="Digite sua senha"
            hint="Mín. 8 caracteres, com letra maiúscula, número e símbolo."
            value={senha}
            onChange={e => setSenha(e.target.value)}
            autoComplete="new-password"
          />

          <Input
            label="Confirme sua senha"
            type="password"
            placeholder="Digite sua senha novamente"
            value={confirmaSenha}
            onChange={e => setConfirmaSenha(e.target.value)}
            error={error}
            autoComplete="new-password"
          />

          <div className="flex flex-col gap-3 mt-2">
            <Button type="submit" fullWidth loading={loading}>
              criar minha conta
            </Button>
          </div>
        </form>

        <p className="text-center text-sm text-[#6b7280] mt-6">
          Já possui conta?{' '}
          <Link to="/login" className="text-[#e86f4b] font-semibold">
            fazer login
          </Link>
        </p>
      </div>
    </div>
  )
}
