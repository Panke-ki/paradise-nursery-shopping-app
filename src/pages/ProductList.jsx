import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem, selectCartItems } from '../features/cart/CartSlice.jsx';

// Kept in this file so the complete catalogue and its behavior are visible in the submission.
const categories = [
  { id: 'foliage', name: 'Statement foliage', description: 'Sculptural leaves that make a room feel alive.' },
  { id: 'easy-care', name: 'Easy-care favorites', description: 'Reliable companions for bright corners and busy weeks.' },
  { id: 'succulents', name: 'Small-space succulents', description: 'Little bursts of green made for shelves and desks.' },
];

const plantsArray = [
  { id: 'monstera-deliciosa', name: 'Monstera Deliciosa', category: 'foliage', price: 34, image: '/plants/monstera.svg', description: 'Glossy, split leaves bring an easy tropical feel.' },
  { id: 'rubber-plant', name: 'Ruby Rubber Plant', category: 'foliage', price: 29, image: '/plants/rubber.svg', description: 'Deep green and burgundy leaves with a bold silhouette.' },
  { id: 'bird-paradise', name: 'Bird of Paradise', category: 'foliage', price: 48, image: '/plants/bird.svg', description: 'Upright, paddle-shaped leaves for a sunny statement.' },
  { id: 'fiddle-leaf-fig', name: 'Fiddle Leaf Fig', category: 'foliage', price: 42, image: '/plants/fiddle.svg', description: 'Large violin-shaped leaves with a beautiful tree form.' },
  { id: 'calathea-orbifolia', name: 'Calathea Orbifolia', category: 'foliage', price: 36, image: '/plants/calathea.svg', description: 'Soft silver stripes make every round leaf glow.' },
  { id: 'alocasia-polly', name: 'Alocasia Polly', category: 'foliage', price: 31, image: '/plants/alocasia.svg', description: 'Arrow-shaped leaves with dramatic pale veins.' },
  { id: 'snake-plant', name: 'Snake Plant', category: 'easy-care', price: 24, image: '/plants/snake.svg', description: 'Architectural upright leaves that thrive on neglect.' },
  { id: 'zz-plant', name: 'ZZ Plant', category: 'easy-care', price: 27, image: '/plants/zz.svg', description: 'Polished, waxy leaflets for low-light spaces.' },
  { id: 'pothos-golden', name: 'Golden Pothos', category: 'easy-care', price: 19, image: '/plants/pothos.svg', description: 'A cheerful trailing vine with golden marbling.' },
  { id: 'peace-lily', name: 'Peace Lily', category: 'easy-care', price: 26, image: '/plants/peace.svg', description: 'Lush green leaves and elegant white blooms.' },
  { id: 'spider-plant', name: 'Spider Plant', category: 'easy-care', price: 18, image: '/plants/spider.svg', description: 'A lively arching plant that makes its own little pups.' },
  { id: 'parlor-palm', name: 'Parlor Palm', category: 'easy-care', price: 23, image: '/plants/palm.svg', description: 'Feathery fronds add a calm, classic touch.' },
  { id: 'echeveria-lola', name: 'Echeveria Lola', category: 'succulents', price: 14, image: '/plants/echeveria.svg', description: 'A pastel rosette with sculpted, powdery leaves.' },
  { id: 'jade-plant', name: 'Jade Plant', category: 'succulents', price: 16, image: '/plants/jade.svg', description: 'Rounded leaves and a sturdy trunk in miniature.' },
  { id: 'haworthia-zebra', name: 'Zebra Haworthia', category: 'succulents', price: 13, image: '/plants/haworthia.svg', description: 'Striped pointed leaves in a compact rosette.' },
  { id: 'string-pearls', name: 'String of Pearls', category: 'succulents', price: 21, image: '/plants/pearls.svg', description: 'Beaded trailing stems spill beautifully over a pot.' },
  { id: 'burros-tail', name: "Burro's Tail", category: 'succulents', price: 18, image: '/plants/burro.svg', description: 'Plump, overlapping leaves on cascading stems.' },
  { id: 'cactus-mix', name: 'Desert Cactus', category: 'succulents', price: 15, image: '/plants/cactus.svg', description: 'A sunny sculptural cactus for a bright windowsill.' },
];

function ShopNavbar({ cartItems }) {
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  return <header className="site-header">
    <Link to="/" className="brand" aria-label="Paradise Nursery home"><span className="brand-mark">✳</span><span>Paradise <em>Nursery</em></span></Link>
    <nav aria-label="Main navigation">
      <Link to="/">Home</Link><Link to="/plants">Plants</Link>
      <Link className="cart-link" to="/cart"><span aria-hidden="true">♧</span> Cart <span className="cart-count" aria-label={`${cartItemCount} items in cart`}>{cartItemCount}</span></Link>
    </nav>
  </header>;
}

function PlantCard({ plant, cartItems }) {
  const dispatch = useDispatch();
  const addedToCart = cartItems.some((item) => item.id === plant.id);
  const handleAddToCart = () => dispatch(addItem(plant));
  return <article className="product-card">
    <div className="product-art"><img src={plant.image} alt={plant.name} loading="lazy" /></div>
    <div className="product-info"><span className="eyebrow">PARADISE PICK</span><h3>{plant.name}</h3><p>{plant.description}</p>
      <div className="product-buy"><strong>${plant.price.toFixed(2)}</strong>
        <button type="button" className="button button-small" onClick={handleAddToCart} disabled={addedToCart} aria-label={addedToCart ? `${plant.name} added to cart` : `Add ${plant.name} to cart`}>
          {addedToCart ? 'Added to Cart ✓' : 'Add to Cart'}
        </button>
      </div>
    </div>
  </article>;
}

export { ShopNavbar, categories, plantsArray };
export default function ProductList() {
  const cartItems = useSelector(selectCartItems);
  return <><ShopNavbar cartItems={cartItems} /><main className="catalog page-wrap">
    <section className="catalog-heading"><div><span className="eyebrow">FIND YOUR NEW FAVORITE</span><h1>Plants for every <em>corner.</em></h1></div><p>Thoughtfully picked houseplants, ready to make themselves at home.</p></section>
    {categories.map((category) => <section className="category-section" key={category.id} id={category.id}>
      <div className="category-heading"><div><span className="category-kicker">THE COLLECTION</span><h2>{category.name}</h2></div><p>{category.description}</p></div>
      <div className="product-grid">{plantsArray.filter((plant) => plant.category === category.id).map((plant) => <PlantCard key={plant.id} plant={plant} cartItems={cartItems} />)}</div>
    </section>)}
  </main></>;
}
