import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from './context/CartContext';

export default function FoodDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [meal, setMeal] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/meals/${id}`);
                setMeal(res.data);
            } catch (error) {
                console.error("Gagal mengambil detail makanan", error);
            }
        };
        fetchDetail();
    }, [id]);

    if (!meal) return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="flex flex-col items-center gap-4">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-200 border-t-purple-600"></div>
                <div className="text-xl font-semibold text-gray-500 animate-pulse">Menyiapkan hidangan...</div>
            </div>
        </div>
    );

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(meal);
        }
    };

    return (
        <div className="min-h-screen py-8 px-4" style={{background: 'linear-gradient(135deg, #fafafa 0%, #f5f5f5 50%, #efefef 100%)'}}>
            <div className="max-w-6xl mx-auto">
                {/* Back Button */}
                <button 
                    onClick={() => navigate(-1)} 
                    className="mb-6 inline-flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-700 transition-colors group"
                >
                    <span className="text-2xl group-hover:-translate-x-1 transition-transform">←</span>
                    <span>Kembali</span>
                </button>

                {/* Detail Container */}
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="grid md:grid-cols-5 gap-8 p-8 md:p-10">
                        {/* Image Side */}
                        <div className="md:col-span-2 flex flex-col gap-4">
                            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 aspect-square flex items-center justify-center">
                                <img 
                                    src={meal.strMealThumb} 
                                    alt={meal.strMeal} 
                                    className="w-full h-full object-cover" 
                                />
                            </div>
                            <div className="flex gap-2">
                                <span className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-bold">
                                    {meal.strCategory}
                                </span>
                                <span className="inline-block bg-gradient-to-r from-orange-400 to-red-500 text-white px-4 py-2 rounded-lg text-sm font-bold">
                                    {meal.strArea}
                                </span>
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="md:col-span-3 flex flex-col justify-between">
                            <div>
                                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                                    {meal.strMeal}
                                </h1>
                                
                                {/* Info Section */}
                                <div className="grid grid-cols-2 gap-4 mb-8 py-6 border-t border-b border-gray-200">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-purple-600">⭐</div>
                                        <div className="text-sm text-gray-600 mt-1">Rating</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-orange-500">👨‍🍳</div>
                                        <div className="text-sm text-gray-600 mt-1">Masakan Istimewa</div>
                                    </div>
                                </div>

                                {/* Instruction Section */}
                                <div className="mb-8">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                        <span>📋</span> Cara Memasak
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed text-sm max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                                        {meal.strInstructions}
                                    </p>
                                </div>
                            </div>

                            {/* Order Section */}
                            <div className="space-y-4 pt-6 border-t border-gray-200">
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-semibold text-gray-700">Jumlah Pesanan</span>
                                    <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-10 h-10 rounded-lg bg-white text-purple-600 font-bold hover:bg-purple-50 transition-colors"
                                        >
                                            −
                                        </button>
                                        <span className="w-8 text-center font-bold text-lg">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-10 h-10 rounded-lg bg-white text-purple-600 font-bold hover:bg-purple-50 transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <button 
                                    onClick={handleAddToCart}
                                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-6 rounded-2xl hover:from-purple-700 hover:to-pink-700 active:scale-95 transition-all shadow-lg text-lg flex items-center justify-center gap-2 group"
                                >
                                    <span className="text-2xl group-hover:animate-bounce">🛒</span>
                                    Tambah ke Keranjang ({quantity})
                                </button>

                                <button 
                                    onClick={() => navigate('/')}
                                    className="w-full bg-gray-100 text-gray-800 font-semibold py-3 px-6 rounded-2xl hover:bg-gray-200 transition-all"
                                >
                                    Terus Belanja
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}