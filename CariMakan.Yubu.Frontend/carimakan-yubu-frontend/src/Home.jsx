import { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import FoodCard from './components/FoodCard';

export default function Home() {
    const [meals, setMeals] = useState([]);
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMeals = async () => {
            setLoading(true);
            setError(null);
            try {
                // Mengambil data dari Backend Bunga (Port 5000)
                const res = await axios.get(`http://localhost:5000/api/meals?search=${query}`);
                setMeals(res.data);
            } catch (error) {
                console.error("Gagal memuat data", error);
                setError("Gagal terhubung ke server. Pastikan backend berjalan.");
            } finally {
                setLoading(false);
            }
        };
        
        // Timeout 500ms agar tidak spam request ke server saat mengetik
        const delayDebounce = setTimeout(() => {
            fetchMeals();
        }, 500);
        return () => clearTimeout(delayDebounce);
    }, [query]);

    return (
        <div className="min-h-screen">
            <SearchBar query={query} setQuery={setQuery} />
            
            <div className="container mx-auto px-4 pb-12">
                {loading ? (
                    <div className="flex flex-col justify-center items-center h-64 gap-4">
                        <div className="animate-spin rounded-full h-20 w-20 border-4 border-purple-200 border-t-purple-600"></div>
                        <p className="text-gray-600 font-semibold text-lg animate-pulse">Mencari makanan lezat...</p>
                    </div>
                ) : error ? (
                    <div className="text-center mt-12">
                        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 max-w-md mx-auto">
                            <span className="text-5xl block mb-4">⚠️</span>
                            <p className="text-red-600 font-bold text-lg">{error}</p>
                        </div>
                    </div>
                ) : meals.length === 0 ? (
                    <div className="text-center mt-12">
                        <div className="text-6xl mb-4 animate-bounce">🔍</div>
                        <p className="text-gray-600 font-semibold text-xl">Makanan "{query}" tidak ditemukan</p>
                        <p className="text-gray-400 mt-2">Coba cari dengan kata kunci lain</p>
                    </div>
                ) : (
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">
                            Hasil Pencarian <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">"{query}"</span>
                        </h2>
                        <p className="text-gray-500 mb-8">Kami menemukan {meals.length} makanan yang sesuai</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {meals.map((meal, index) => (
                                <div key={meal.idMeal} style={{animationDelay: `${index * 50}ms`}} className="animate-fadeIn">
                                    <FoodCard meal={meal} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}