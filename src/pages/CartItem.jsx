import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeItem, selectCartItems, selectCartTotal, updateQuantity } from '../features/cart/CartSlice.jsx';
import { ShopNavbar } from './ProductList.jsx';

const money = (amount) => `$${amount.toFixed(2)}`;
export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  return <><ShopNavbar cartItems={items} /><main className="cart-page page-wrap">
    <div className="cart-heading"><div><span className="eyebrow">YOUR GREEN CORNER</span><h1>Shopping <em>cart.</em></h1></div><span className="cart-summary">{items.reduce((sum, item) => sum + item.quantity, 0)} items</span></div>
    {items.length === 0 ? <section className="empty-cart"><div className="empty-icon">♧</div><h2>Your cart is ready to grow.</h2><p>Pick a plant (or two) to bring a little paradise home.</p><Link className="button" to="/plants">Continue shopping</Link></section> : <div className="cart-layout">
      <section className="cart-list" aria-label="Shopping cart items">{items.map((item) => <article className="cart-row" key={item.id}>
        <img src={item.image} alt={item.name} /><div className="cart-product"><h2>{item.name}</h2><p>Houseplant · {money(item.price)} each</p><button type="button" className="text-button remove-button" onClick={() => dispatch(removeItem(item.id))}>Remove</button></div>
        <div className="quantity-control" aria-label={`Quantity for ${item.name}`}><button type="button" aria-label="Decrease quantity" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button><span>{item.quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button></div>
        <strong className="line-total">{money(item.price * item.quantity)}</strong>
      </article>)}</section>
      <aside className="order-summary"><span className="eyebrow">A GOOD CHOICE</span><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><strong>{money(total)}</strong></div><div className="summary-line muted"><span>Delivery</span><span>Calculated at checkout</span></div><div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div><button type="button" className="button checkout-button" onClick={() => window.alert('Coming soon — checkout will be available shortly.')}>Checkout <span>→</span></button><Link className="continue-link" to="/plants">← Continue shopping</Link></aside>
    </div>}
  </main></>;
}
