import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Auth
import SplashPage from './pages/auth/SplashPage'
import LoginPage from './pages/auth/LoginPage'
import CreateAccountPage from './pages/auth/CreateAccountPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'

// App shell
import AppLayout from './components/layout/AppLayout'

// Main tabs
import DashboardPage from './pages/dashboard/DashboardPage'
import ChatPage from './pages/chat/ChatPage'
import FinanceiroPage from './pages/financeiro/FinanceiroPage'
import CalendarioPage from './pages/calendario/CalendarioPage'
import ContaPage from './pages/conta/ContaPage'

// Property (inside tab layout — keeps bottom nav)
import PropriedadeDetalhesPage from './pages/propriedade/PropriedadeDetalhesPage'
import ChatConversaPage from './pages/chat/ChatConversaPage'

// Detail screens — no tab bar
import ChatNovaConversa from './pages/chat/ChatNovaConversa'
import PropriedadeEmProcessoPage from './pages/propriedade/PropriedadeEmProcessoPage'
import CadastroImovelPage from './pages/cadastro-imovel/CadastroImovelPage'
import CadastroProprietarioPage from './pages/cadastro-proprietario/CadastroProprietarioPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<SplashPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/criar-conta" element={<CreateAccountPage />} />
        <Route path="/recuperar-senha" element={<ResetPasswordPage />} />

        {/* App with bottom tab bar */}
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="/app/inicio" replace />} />
          <Route path="inicio" element={<DashboardPage />} />
          <Route path="chat" element={<ChatPage />} />
          <Route path="financeiro" element={<FinanceiroPage />} />
          <Route path="calendario" element={<CalendarioPage />} />
          <Route path="conta" element={<ContaPage />} />
          {/* Property details keeps the tab bar */}
          <Route path="propriedade/:id" element={<PropriedadeDetalhesPage />} />
          {/* Chat conversation keeps the tab bar */}
          <Route path="chat/nova" element={<ChatNovaConversa />} />
          <Route path="chat/:id" element={<ChatConversaPage />} />
        </Route>

        {/* Detail screens — no tab bar */}
        <Route path="/app/propriedade/:id/processo" element={<PropriedadeEmProcessoPage />} />
        <Route path="/app/cadastro-imovel" element={<CadastroImovelPage />} />
        <Route path="/app/cadastro-proprietario/dados-pessoais" element={<CadastroProprietarioPage />} />
        <Route path="/app/cadastro-proprietario/endereco" element={<CadastroProprietarioPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
