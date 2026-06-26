import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Home, MessageSquare, DollarSign, User, Calendar } from 'lucide-react'

const navLeft = [
  { path: '/app/inicio', icon: Home, label: 'Início' },
  { path: '/app/chat', icon: MessageSquare, label: 'Chat' },
]

const navRight = [
  { path: '/app/financeiro', icon: DollarSign, label: 'Financeiro' },
  { path: '/app/conta', icon: User, label: 'Conta' },
]

export default function AppLayout() {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path: string) => location.pathname.startsWith(path)
  const calActive = location.pathname.startsWith('/app/calendario')

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1 pb-20 overflow-y-auto">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-[#e5e7eb] z-50">
        <div className="flex items-end justify-around h-16 px-2">
          {navLeft.map(({ path, icon: Icon, label }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center gap-0.5 flex-1 pb-1 cursor-pointer"
            >
              <Icon
                size={22}
                className={isActive(path) ? 'text-[#e86f4b]' : 'text-[#9ca3af]'}
              />
              <span
                className={`text-[10px] font-medium ${
                  isActive(path) ? 'text-[#e86f4b]' : 'text-[#9ca3af]'
                }`}
              >
                {label}
              </span>
            </button>
          ))}

          {/* FAB — Calendário */}
          <button
            onClick={() => navigate('/app/calendario')}
            className="relative -top-4 flex items-center justify-center w-14 h-14 rounded-full bg-[#e86f4b] shadow-lg cursor-pointer flex-shrink-0"
            style={{ boxShadow: '0 4px 16px rgba(232,111,75,0.4)' }}
          >
            <Calendar
              size={24}
              className={calActive ? 'text-white' : 'text-white'}
            />
          </button>

          {navRight.map(({ path, icon: Icon, label }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center gap-0.5 flex-1 pb-1 cursor-pointer"
            >
              <Icon
                size={22}
                className={isActive(path) ? 'text-[#e86f4b]' : 'text-[#9ca3af]'}
              />
              <span
                className={`text-[10px] font-medium ${
                  isActive(path) ? 'text-[#e86f4b]' : 'text-[#9ca3af]'
                }`}
              >
                {label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
