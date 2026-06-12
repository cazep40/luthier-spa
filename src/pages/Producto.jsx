import { useParams, Link } from 'react-router-dom'
import { guitarras } from '../data/guitarras'

export default function Producto() {
    const { id } = useParams()
    // Buscamos la guitarra convirtiendo el id de la URL a número
    const guitarra = guitarras.find(g => g.id === Number(id))

    if (!guitarra) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-stone-800">Producto no encontrado</h2>
                <Link to="/catalogo" className="text-amber-700 underline mt-4 inline-block">
                    ← Volver al catálogo
                </Link>
            </div>
        )
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-20">
            <Link to="/catalogo" className="text-amber-700 hover:text-amber-800 transition-colors mb-8 inline-block font-medium">
                ← Volver al catálogo
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-4">
                <div className="bg-stone-100 rounded-xl overflow-hidden shadow-md relative">
                    <img
                        src={guitarra.imagen}
                        alt={guitarra.nombre}
                        className="w-full aspect-4/5 object-cover"
                    />
                    {guitarra.badge && (
                        <span className="absolute top-4 left-4 bg-stone-800 text-amber-50 px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold">
                            {guitarra.badge}
                        </span>
                    )}
                </div>

                <div className="flex flex-col gap-6">
                    <p className="text-sm text-amber-700 tracking-widest uppercase font-bold">
                        {guitarra.marca}
                    </p>
                    <h1 className="text-3xl font-bold font-serif text-stone-800">
                        {guitarra.nombre}
                    </h1>
                    <p className="text-2xl font-bold text-amber-700">
                        {guitarra.precio.toLocaleString()} €
                    </p>
                    <p className="text-stone-600 leading-relaxed">
                        {guitarra.descripcion}
                    </p>

                    <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                        <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider mb-3">
                            Especificaciones
                        </h3>
                        <ul className="flex flex-col gap-2">
                            {guitarra.specs.map((spec, index) => (
                                <li key={index} className="flex items-center gap-2 text-sm text-stone-700">
                                    <span className="w-1.5 h-1.5 bg-amber-600 rounded-full shrink-0"></span>
                                    {spec}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button className="bg-amber-700 text-amber-50 font-bold py-3 px-6 rounded-lg hover:bg-amber-800 transition-all active:scale-95 shadow-sm">
                        AÑADIR AL CARRITO
                    </button>
                </div>
            </div>
        </div>
    )
}