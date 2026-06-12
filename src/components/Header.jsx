import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-amber-50/80 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        <h1 className="text-2xl font-bold font-serif text-stone-800">
          Luthier & Co.
        </h1>
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-stone-800 hover:text-amber-700 transition-colors">
            Inicio
          </Link>
          <Link to="/catalogo" className="text-stone-800 hover:text-amber-700 transition-colors">
            Catálogo
          </Link>
        </div>
      </div>
    </nav>
  )
}