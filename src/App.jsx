import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import MainLayout from './layouts/MainLayout'
import RepertoirePage from './pages/RepertoirePage'
import MyTicketsPage from './pages/MyTicketsPage'
import RegisterPage from './pages/RegisterPage'
import BarOfferPage from './pages/BarOfferPage'
import BuyTicketPage from './pages/BuyTicketPage'
import './global.css'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<RepertoirePage />} />
            <Route path="/oferta-baru" element={<BarOfferPage />} />
            <Route path="/bilety" element={<MyTicketsPage />} />
            <Route path="/rejestracja" element={<RegisterPage />} />
            <Route path="/zakup-biletu/:seansId" element={<BuyTicketPage />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App