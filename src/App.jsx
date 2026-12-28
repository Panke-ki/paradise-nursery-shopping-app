import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './components/Navbar.jsx';
import AboutUs from './pages/AboutUs.jsx';
import CartItem from './pages/CartItem.jsx';
import ProductList from './pages/ProductList.jsx';
import { selectCartCount } from './features/cart/CartSlice.jsx';

function LandingPage() {
  return <main className="landing">
    <div className="hero-backdrop" />
    <section className="hero-copy">
      <span className="eyebrow">A BREATH OF GREEN, AT HOME</span>
      <h1>Paradise<br /><em>Nursery</em></h1>
      <p>Make room for a little more life. Find the houseplant that feels like it was always meant to be yours.</p>
      <Link className="button hero-button" to="/plants">Get Started <span>↗</span></Link>
    </section>
    <div className="hero-plant"><img src="/plants/monstera.svg" alt="Lush illustrated monstera plant" /><span className="plant-note">GROW AT YOUR OWN PACE</span></div>
    <div className="hero-footer"><span>PLANTS WITH PERSONALITY</span><span>GOOD THINGS GROW HERE</span><span>EST. WITH CARE</span></div>
    <section className="home-about"><span className="eyebrow">OUR PHILOSOPHY</span><h2>A little green can change the whole <em>feeling of a room.</em></h2><p>We make finding your next favorite plant simple, joyful, and just a little bit magical.</p><Link className="text-link" to="/about">A bit about us <span>→</span></Link></section>
    <section className="home-categories"><span className="eyebrow">A PLACE TO BEGIN</span><h2>What feels like <em>you?</em></h2><div className="category-links"><Link to="/plants#foliage"><span>01</span><strong>Statement foliage</strong><span>↗</span></Link><Link to="/plants#easy-care"><span>02</span><strong>Easy-care favorites</strong><span>↗</span></Link><Link to="/plants#succulents"><span>03</span><strong>Small-space succulents</strong><span>↗</span></Link></div></section>
  </main>;
}

export default function App() {
  const cartCount = useSelector(selectCartCount);
  const location = useLocation();
  return <><Navbar cartCount={cartCount} /><Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/about" element={<AboutUs />} />
    <Route path="/plants" element={<ProductList key={location.pathname} />} />
    <Route path="/cart" element={<CartItem />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes><footer className="site-footer"><span>Paradise Nursery</span><span>Grow a little good.</span><span>© 2026 Paradise Nursery</span></footer></>;
}
