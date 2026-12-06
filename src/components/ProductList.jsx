import { useState } from 'react';
import { Alert, Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Link } from 'react-router-dom';
import ProductCard, { ProductImage, Price } from './ProductCard';

export default function ProductList({ products, shop, onReset }) {
  const [preview, setPreview] = useState(null);
  if (!products.length) return <Alert severity="info" action={onReset && <Button onClick={onReset}>Сбросить</Button>}>Товары не найдены.</Alert>;
  return <>
    <div className="product-grid">{products.map(product =>
      <ProductCard key={product.id} product={product} shop={shop} onPreview={setPreview} />)}</div>
    <Dialog open={Boolean(preview)} onClose={() => setPreview(null)} aria-labelledby="preview-title" fullWidth maxWidth="xs">
      {preview && <><DialogTitle id="preview-title">{preview.title}</DialogTitle><DialogContent>
        <ProductImage product={preview} /><p>{preview.description}</p><Price product={preview} />
        <p>{preview.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
      </DialogContent><DialogActions><Button onClick={() => setPreview(null)}>Закрыть</Button>
        <Button component={Link} to={'/catalog/' + preview.id}>Подробнее</Button>
        <Button variant="contained" disabled={!preview.isAvailable} onClick={() => { shop.add(preview); setPreview(null); }}>В корзину</Button>
      </DialogActions></>}
    </Dialog>
  </>;
}
