import { useEffect, useMemo, useState } from 'react';
import { CssBaseline, Snackbar, ThemeProvider } from '@mui/material';
import { Link, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import ProductLoader from './components/ProductLoader';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import ContactsPage from './pages/ContactsPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';
import { makeTheme } from './theme/muiTheme';
import { useSavedState } from './utils/storage';

function restoreCart(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  return value.filter(item => {
    if (!Number.isInteger(item?.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || seen.has(item.productId)) return false;
    seen.add(item.productId);
    return true;
  }).map(item => ({ productId: item.productId, quantity: Math.min(item.quantity, 99) }));
}

function StorePages({ products, setItems }) {
  useEffect(() => {
    const available = new Set(products.filter(p => p.isAvailable).map(p => p.id));
    setItems(previous => previous.every(item => available.has(item.productId)) ? previous : previous.filter(item => available.has(item.productId)));
  }, [products, setItems]);
  return <Outlet context={products} />;
}

export default function App() {
  const [mode, setMode] = useSavedState('theme', 'light', value => value === 'dark' ? 'dark' : 'light');
  const [items, setItems] = useSavedState('cart', [], restoreCart);
  const [favorites, setFavorites] = useSavedState('favorites', [], value => Array.isArray(value) ? value.filter(Number.isInteger) : []);
  const [promo, setPromo] = useSavedState('promo', '', value => value === 'MOUSE10' ? value : '');
  const [notice, setNotice] = useState(null);
  const theme = useMemo(() => makeTheme(mode), [mode]);
  const { pathname, search } = useLocation();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  useEffect(() => {
    window.scrollTo(0, 0);
    setNotice(null);
  }, [pathname, search]);
  useEffect(() => {
    if (!items.length) setPromo('');
  }, [items.length, setPromo]);

  function add(product) {
    if (!product.isAvailable) return;
    const full = items.some(item => item.productId === product.id && item.quantity >= 99);
    if (!full) setItems(previous => {
      if (!previous.some(item => item.productId === product.id)) return [...previous, { productId: product.id, quantity: 1 }];
      return previous.map(item => item.productId === product.id ? { ...item, quantity: Math.min(99, item.quantity + 1) } : item);
    });
    setNotice({ message: full ? 'Можно добавить до 99 штук одной модели.' : product.title + ' — в корзине.', key: Date.now() });
  }
  function setQuantity(id, quantity) {
    setItems(previous => quantity === 0 ? previous.filter(item => item.productId !== id)
      : previous.map(item => item.productId === id ? { ...item, quantity } : item));
  }
  function toggleFavorite(id) {
    setFavorites(previous => previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id]);
  }
  const shop = { items, promo, setPromo, favorites, toggleFavorite, add, setQuantity, clearCart: () => { setItems([]); setPromo(''); } };
  return <ThemeProvider theme={theme}><CssBaseline /><div className={'site ' + mode}>
    <a className="skip" href="#main">К содержанию</a>
    <Header count={count} mode={mode} toggleTheme={() => setMode(mode === 'light' ? 'dark' : 'light')} />
    <main id="main" tabIndex="-1"><Routes>
      <Route element={<ProductLoader>{products => <StorePages products={products} setItems={setItems} />}</ProductLoader>}>
        <Route index element={<HomePage shop={shop} />} /><Route path="catalog" element={<CatalogPage shop={shop} />} />
        <Route path="category/:category" element={<CatalogPage shop={shop} />} />
        <Route path="cart" element={<CartPage shop={shop} />} /><Route path="order" element={<OrderPage shop={shop} />} />
      </Route>
      <Route path="catalog/:productId" element={<ProductPage shop={shop} />} />
      <Route path="contacts" element={<ContactsPage />} /><Route path="*" element={<NotFoundPage />} />
    </Routes></main>
    <footer><span><strong>mouseshop</strong> · Учебный магазин</span><Link to="/contacts">Контакты</Link></footer>
    <Snackbar key={notice?.key} open={Boolean(notice)} message={notice?.message} autoHideDuration={2400} onClose={() => setNotice(null)} />
  </div></ThemeProvider>;
}
