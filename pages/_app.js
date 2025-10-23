// pages/_app.js
// Removed the ProductList.css import
export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}