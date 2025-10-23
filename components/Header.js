import styles from '../styles/ProductList.module.css';
export default function Header() {
  return (
    <header className="header">
      <h2 className="logo">Appscrip Store</h2>
      <nav>
        <a href="#">Home</a>
        <a href="#">Categories</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}
