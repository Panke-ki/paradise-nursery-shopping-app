import { Link } from 'react-router-dom';

export default function Navbar({ cartCount = 0 }) {
  return <header className="site-header">
    <Link to="/" className="brand" aria-label="Paradise Nursery home"><span className="brand-mark">✳</span><span>Paradise <em>Nursery</em></span></Link>
    <nav aria-label="Main navigation">
      <Link to="/">Home</Link><Link to="/plants">Plants</Link>
      <Link className="cart-link" to="/cart"><span aria-hidden="true">♧</span> Cart <span className="cart-count">{cartCount}</span></Link>
    </nav>
  </header>;
}
