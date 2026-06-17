export default function SearchBar({ query, setQuery }) {
    return (
        <div className="py-8 px-4" style={{background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%)'}}>
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-center mb-3">
                    <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">🍽️ Cari Makananmu</h1>
                </div>
                <div className="relative w-full max-w-2xl mx-auto">
                    <input 
                        type="text" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari: Chicken, Beef, Pizza, Nasi..." 
                        className="w-full px-5 py-3.5 pl-6 pr-12 border-2 border-purple-300 rounded-xl shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-400/40 focus:border-purple-400 text-gray-700 transition-all text-base font-medium placeholder-gray-400 bg-white hover:border-purple-400"
                    />
                    <span className="absolute right-4 top-3.5 text-gray-400 text-2xl pointer-events-none">🔍</span>
                </div>
            </div>
        </div>
    );
}