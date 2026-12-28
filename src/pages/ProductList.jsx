import { categories, products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductList() {
  return <main className="catalog page-wrap"><section className="catalog-heading"><div><span className="eyebrow">FIND YOUR NEW FAVORITE</span><h1>Plants for every <em>corner.</em></h1></div><p>Thoughtfully picked houseplants, ready to make themselves at home.</p></section>
    {categories.map((category) => <section className="category-section" key={category.id} id={category.id}>
      <div className="category-heading"><div><span className="category-kicker">THE COLLECTION</span><h2>{category.name}</h2></div><p>{category.description}</p></div>
      <div className="product-grid">{products.filter((product) => product.category === category.id).map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </section>)}
  </main>;
}
