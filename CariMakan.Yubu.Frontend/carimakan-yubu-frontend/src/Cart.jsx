import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from './context/CartContext';

export default function Cart() {
    const navigate = useNavigate();
    const { cart, removeFromCart } = useContext(CartContext);

    // Group items by meal ID
    const groupedItems = cart.reduce((acc, item) => {
        const existingItem = acc.find(i => i.idMeal === item.idMeal);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            acc.push({ ...item, quantity: 1 });
        }
        return acc;
    }, []);

    const totalItems = cart.length;
    const totalPrice = groupedItems.reduce((sum, item) => sum + (25000 * item.quantity), 0);

    return (
        <div className="min-h-screen py-8 px-4" style={{background: 'linear-gradient(135deg, #fafafa 0%, #f5f5f5 50%, #efefef 100%)'}}>
            <div className="max-w-4xl mx-auto">
                <button 
                    onClick={() => navigate(-1)} 
                    className="mb-6 inline-flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-700 transition-colors group"
                >
                    <span className="text-2xl group-hover:-translate-x-1 transition-transform">←</span>
                    <span>Kembali</span>
                </button>

                {cart.length === 0 ? (
                    <div className="bg-white rounded-3xl shadow-xl p-12 text-center border border-gray-100">
                        <div className="text-6xl mb-4">🛒</div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Keranjang Kosong</h2>
                        <p className="text-gray-500 mb-6">Belum ada makanan yang ditambahkan</p>
                        <Link to="/" className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-8 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all">
                            Mulai Berbelanja
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="md:col-span-2">
                            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
                                    <h1 className="text-3xl font-bold">🛒 Keranjang Belanja</h1>
                                    <p className="text-white/80 mt-1">{totalItems} item</p>
                                </div>
                                
                                <div className="divide-y divide-gray-100">
                                    {groupedItems.map((item) => (
                                        <div key={item.idMeal} className="p-6 hover:bg-gray-50 transition-colors">
                                            <div className="flex gap-4">
                                                <img 
                                                    src={item.strMealThumb} 
                                                    alt={item.strMeal} 
                                                    className="w-24 h-24 rounded-xl object-cover"
                                                />
                                                <div className="flex-1">
                                                    <h3 className="text-lg font-bold text-gray-800 mb-1">{item.strMeal}</h3>
                                                    <p className="text-sm text-gray-500 mb-2">{item.strCategory} • {item.strArea}</p>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-xl font-bold text-purple-600">Rp 25.000 x {item.quantity}</span>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.idMeal)}
                                                    className="text-red-500 hover:text-red-700 font-bold text-2xl h-fit"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="md:col-span-1">
                            <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 sticky top-24 h-fit">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6">Ringkasan</h2>
                                
                                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Item ({totalItems})</span>
                                        <span className="font-semibold">Rp {(totalPrice).toLocaleString('id-ID')}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Pengiriman</span>
                                        <span className="font-semibold text-green-600">Gratis</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-xl font-bold text-gray-800">Total</span>
                                    <span className="text-3xl font-bold text-purple-600">Rp {(totalPrice).toLocaleString('id-ID')}</span>
                                </div>

                                <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-4 rounded-xl hover:from-purple-700 hover:to-pink-700 active:scale-95 transition-all shadow-lg text-lg mb-3">
                                    Checkout
                                </button>
                                
                                <Link to="/" className="block text-center text-purple-600 font-semibold py-2 hover:text-purple-700 transition-colors">
                                    Terus Belanja
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
