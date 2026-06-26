import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import WelhomeLogo from './WelhomeLogo'

interface Props {
  showLogo?: boolean
  title?: string
  subtitle?: string
  showBack?: boolean
  onBack?: () => void
  right?: React.ReactNode
}

export default function AppHeader({
  showLogo = true,
  title,
  subtitle,
  showBack = false,
  onBack,
  right,
}: Props) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) onBack()
    else navigate(-1)
  }

  if (showLogo) {
    return (
      <header className="bg-[#142733] flex items-center justify-center h-16 px-4 flex-shrink-0">
        <WelhomeLogo size="sm" inverted />
      </header>
    )
  }

  return (
    <header className="bg-white flex items-center justify-between h-14 px-4 border-b border-[#f3f4f6] flex-shrink-0">
      {showBack ? (
        <button
          onClick={handleBack}
          className="flex items-center gap-1 text-[#142733] cursor-pointer"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
          <span className="text-sm font-semibold">Voltar</span>
        </button>
      ) : (
        <div className="w-16" />
      )}

      <div className="text-center flex-1 px-2">
        {title && (
          <h1 className="text-base font-bold text-[#142733] truncate">{title}</h1>
        )}
        {subtitle && <p className="text-xs text-[#6b7280]">{subtitle}</p>}
      </div>

      <div className="w-16 flex justify-end">{right ?? <span />}</div>
    </header>
  )
}
