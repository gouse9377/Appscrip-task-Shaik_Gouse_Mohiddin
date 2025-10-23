import styles from '../styles/ProductList.module.css';
export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Appscrip Demo | Built by Your Name</p>
    </footer>
  );
}
