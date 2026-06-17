import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Header() {
    const { cart } = useContext(CartContext);
    return (
        <header className="sticky top-0 z-50 shadow-lg" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group">
                    <span className="text-3xl">🍽️</span>
                    <span className="text-2xl font-extrabold text-white tracking-tight drop-shadow-lg group-hover:scale-105 transition-transform duration-300">
                        CariMakan
                    </span>
                </Link>
                <Link to="/cart" className="flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-2.5 rounded-xl hover:bg-white/25 transition-all duration-300 group cursor-pointer border border-white/20">
                    <span className="text-2xl group-hover:animate-bounce transition-all">🛒</span>
                    <div className="flex flex-col">
                        <span className="font-bold text-white text-sm">Keranjang</span>
                        <span className="text-xs text-white/80 font-semibold">{cart.length} item</span>
                    </div>
                    {cart.length > 0 && (
                        <span className="ml-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                            {cart.length}
                        </span>
                    )}
                </Link>
            </div>
        </header>
    );
}