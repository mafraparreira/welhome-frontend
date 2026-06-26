import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logoWelhome from '../../assets/logo-welhome.svg'

export default function SplashPage() {
  const navigate = useNavigate()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const fadeIn = setTimeout(() => setVisible(true), 50)
    const fadeOut = setTimeout(() => setVisible(false), 1600)
    const redirect = setTimeout(() => navigate('/login'), 2100)
    return () => {
      clearTimeout(fadeIn)
      clearTimeout(fadeOut)
      clearTimeout(redirect)
    }
  }, [navigate])

  return (
    <div className="flex items-center justify-center min-h-dvh bg-white">
      <div
        className="transition-opacity duration-500"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <img src={logoWelhome} alt="Welhome" className="h-6" />
      </div>
    </div>
  )
}
