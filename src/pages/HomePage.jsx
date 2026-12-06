import { useState } from 'react';
import { Button, Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import East from '@mui/icons-material/East';
import Close from '@mui/icons-material/Close';
import { Link, useOutletContext } from 'react-router-dom';
import ProductList from '../components/ProductList';
import { OrderForm } from './OrderPage';

export default function HomePage({ shop }) {
  const products = useOutletContext();
  const [quickOrder, setQuickOrder] = useState(false);
  const g305 = products.find(product => product.slug === 'g305');
  return <>
    <section className="hero">
      <div className="hero-copy"><h1>Мыши для<br />работы и игр</h1>
        <p>Проводные и беспроводные модели Logitech, Razer, SteelSeries и HyperX.</p>
        <div className="actions"><Button variant="contained" component={Link} to="/catalog" endIcon={<East />}>Открыть каталог</Button>
          {g305?.isAvailable && <Button className="hero-secondary" onClick={() => setQuickOrder(true)}>Заявка на G305</Button>}</div>
      </div>
      {g305 && <Link className="hero-photo" to={'/catalog/' + g305.id}>
        <picture><source type="image/webp" srcSet="/images/g305-480.webp 480w, /images/g305-960.webp 960w" sizes="(min-width: 800px) 42vw, 90vw" />
          <img src="/images/g305-960.jpg" width="960" height="720" alt="Чёрная беспроводная мышь Logitech G305" /></picture>
        <span>Logitech G305 <East fontSize="small" /></span></Link>}
    </section>
    <section><div className="section-title"><h2>Популярные модели</h2><Link to="/catalog">Весь каталог →</Link></div>
      <ProductList products={products.filter(p => p.featured)} shop={shop} /></section>
    <Dialog open={quickOrder} onClose={() => setQuickOrder(false)} fullWidth maxWidth="sm" aria-labelledby="quick-title">
      <DialogTitle id="quick-title" className="section-title">Заявка на G305<IconButton aria-label="Закрыть" onClick={() => setQuickOrder(false)}><Close /></IconButton></DialogTitle>
      <DialogContent>{quickOrder && <OrderForm products={products} shop={shop} selected={String(g305.id)} fixedProduct />}</DialogContent>
    </Dialog>
  </>;
}
