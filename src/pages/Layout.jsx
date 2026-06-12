import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Layout() {
  return (
    <div className="bg-amber-50 text-stone-800 min-h-screen flex flex-col">
      <Header />
      <main className="pt-20 grow">
        {/* Marcador donde se renderizan las rutas hijas */}
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}