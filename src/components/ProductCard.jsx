import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems } from '../features/cart/CartSlice.jsx';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const inCart = useSelector(selectCartItems).some((item) => item.id === product.id);
  return <article className="product-card">
    <div className="product-art"><img src={product.image} alt={product.name} loading="lazy" /></div>
    <div className="product-info"><span className="eyebrow">PARADISE PICK</span><h3>{product.name}</h3><p>{product.description}</p>
      <div className="product-buy"><strong>${product.price.toFixed(2)}</strong><button className="button button-small" disabled={inCart} onClick={() => dispatch(addItem(product))}>{inCart ? 'Added ✓' : 'Add to Cart'}</button></div>
    </div>
  </article>;
}
