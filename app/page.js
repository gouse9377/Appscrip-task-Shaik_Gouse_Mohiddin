import styles from '../styles/ProductList.module.css';

export default function ProductList() {
  return (
    <div className={styles.productList}>
      <div className={styles.logo}>My Shop</div>

      <nav className={styles.nav}>
        <a className={styles.navLink} href="/">Home</a>
        <a className={styles.navLink} href="/products">Products</a>
        <a className={styles.navLink} href="/contact">Contact</a>
      </nav>

      <div className={styles.productItem}>Product 1</div>
      <div className={styles.productItem}>Product 2</div>
      <div className={styles.productItem}>Product 3</div>
    </div>
  );
}
