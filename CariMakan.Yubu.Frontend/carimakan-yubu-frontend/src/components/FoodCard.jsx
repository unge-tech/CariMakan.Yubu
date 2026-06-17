import { Link } from 'react-router-dom';

export default function FoodCard({ meal }) {
    return (
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
            {/* Image Container */}
            <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 h-40">
                <img 
                    src={meal.strMealThumb} 
                    alt={meal.strMeal} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 right-3 bg-gradient-to-r from-orange-400 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                    {meal.strArea}
                </div>
            </div>
            
            {/* Content Container */}
            <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                    <span className="inline-block text-xs font-bold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full mb-2">
                        {meal.strCategory}
                    </span>
                    <h2 className="text-lg font-bold text-gray-800 line-clamp-2 group-hover:text-purple-600 transition-colors">
                        {meal.strMeal}
                    </h2>
                </div>
                
                <Link to={`/detail/${meal.idMeal}`} className="block mt-4">
                    <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-2.5 px-3 rounded-lg hover:from-purple-600 hover:to-pink-600 active:scale-95 transition-all shadow-md hover:shadow-lg text-sm">
                        Lihat Detail →
                    </button>
                </Link>
            </div>
        </div>
    );
}