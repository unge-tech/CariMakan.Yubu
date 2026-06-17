import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Home from './Home';
import FoodDetail from './FoodDetail';
import Cart from './Cart';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen font-sans text-gray-800" style={{background: 'linear-gradient(135deg, #fafafa 0%, #f5f5f5 50%, #efefef 100%)'}}>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detail/:id" element={<FoodDetail />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
