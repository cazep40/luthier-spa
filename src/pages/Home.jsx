import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
            <h1 className="text-5xl font-bold font-serif text-stone-800 mb-4">
                Luthier & Co.
            </h1>
            <p className="text-xl text-stone-600 max-w-lg mb-8">
                La excelencia de un instrumento hecho a mano.
            </p>
            <Link
                to="/catalogo"
                className="bg-amber-700 text-amber-50 font-bold py-3 px-8 rounded-lg hover:bg-amber-800 transition-all active:scale-95 shadow-md"
            >
                VER CATÁLOGO
            </Link>
        </div>
    )
}