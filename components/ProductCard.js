import styles from '../styles/ProductList.module.css';
export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} className="product-img" />
      <h2 className="product-title">{product.title}</h2>
      <p className="price">${product.price}</p>
      <button className="btn">Add to Cart</button>
    </div>
  );
}
