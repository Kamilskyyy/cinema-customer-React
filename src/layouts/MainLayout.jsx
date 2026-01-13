import Header from '../components/Header'
import Footer from '../components/Footer'
import './MainLayout.css'

export default function MainLayout({ children }) {
  return (
    <div className="layout">
      <Header />
      <main className="layout-content">
        {children}
      </main>
      <Footer />
    </div>
  )
}