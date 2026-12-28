import { useSelector } from 'react-redux';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import AboutUs from './pages/AboutUs.jsx';
import CartItem from './pages/CartItem.jsx';
import ProductList from './pages/ProductList.jsx';
import { selectCartCount } from './features/cart/CartSlice.jsx';
import Home from './pages/Home.jsx';

export default function AppRouter() {
  const count = useSelector(selectCartCount);
  const location = useLocation();
  return <><Navbar cartCount={count} /><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<AboutUs />} /><Route path="/plants" element={<ProductList key={location.pathname} />} /><Route path="/cart" element={<CartItem />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes><footer className="site-footer"><span>Paradise Nursery</span><span>Grow a little good.</span><span>© 2026 Paradise Nursery</span></footer></>;
}
