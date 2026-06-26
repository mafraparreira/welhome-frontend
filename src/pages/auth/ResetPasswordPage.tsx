import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../../components/shared/Input'
import Button from '../../components/shared/Button'
import logoWelhome from '../../assets/logo-welhome.svg'

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  function submit() {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      setTimeout(() => navigate('/login'), 3000)
    }, 1000)
  }

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      <div className="flex-1 flex flex-col justify-center px-6 py-10">
        {sent ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-16 h-16 rounded-full bg-[#dcfce7] flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-[#142733]">Instruções enviadas!</h2>
            <p className="text-sm text-[#6b7280]">
              Verifique seu email e siga as instruções para redefinir sua senha.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center mb-8">
              <img src={logoWelhome} alt="Welhome" className="h-6 mb-2" />
              <h1 className="text-sm font-bold text-[#142733] text-center">
                vamos resolver isso juntos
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

              <div className="mt-2">
                <Button type="submit" fullWidth loading={loading}>
                  enviar instruções
                </Button>
              </div>
            </form>

            <p className="text-center text-sm text-[#6b7280] mt-6">
              Lembrou a senha?{' '}
              <Link to="/login" className="text-[#e86f4b] font-semibold">
                fazer login
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
