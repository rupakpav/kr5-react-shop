import { Button, Card, Chip, IconButton, Tooltip } from '@mui/material';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Favorite from '@mui/icons-material/Favorite';
import AddShoppingCart from '@mui/icons-material/AddShoppingCart';
import { Link } from 'react-router-dom';
import { categories, money, productPrice } from '../utils/productUtils';

export function ProductImage({ product, large = false }) {
  const base = '/images/' + product.slug;
  return <img className="product-image" src={base + (large ? '-960.jpg' : '-480.jpg')}
    srcSet={base + '-480.jpg 480w, ' + base + '-960.jpg 960w'}
    sizes={large ? '(min-width: 800px) 50vw, 100vw' : '(min-width: 900px) 350px, (min-width: 600px) 48vw, 100vw'}
    alt={product.title} width="960" height="720" loading={large ? 'eager' : 'lazy'} />;
}

export function Price({ product }) {
  return <span className="price">{money(productPrice(product))} {product.discountPercent > 0 && <del>{money(product.price)}</del>}</span>;
}

export default function ProductCard({ product, shop, onPreview }) {
  const favorite = shop.favorites.includes(product.id);
  return <Card variant="outlined" component="article" className="product-card">
    <div className="card-photo">
      <Link to={'/catalog/' + product.id} aria-label={'Подробнее о ' + product.title}><ProductImage product={product} /></Link>
      {product.discountPercent > 0 && <Chip className="discount" size="small" label={'−' + product.discountPercent + '%'} />}
      <Tooltip title={favorite ? 'Убрать из избранного' : 'В избранное'}><IconButton className="heart" aria-label={'Избранное: ' + product.title} aria-pressed={favorite} onClick={() => shop.toggleFavorite(product.id)}>
        {favorite ? <Favorite /> : <FavoriteBorder />}
      </IconButton></Tooltip>
    </div>
    <div className="card-content">
      <div className="meta"><span>{categories[product.category]}</span><span aria-label={'Рейтинг ' + product.rating}>★ {product.rating.toFixed(1)}</span></div>
      <h3><Link to={'/catalog/' + product.id}>{product.title}</Link></h3>
      <p className="card-desc">{product.description}</p>
      <span className="stock">{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</span>
      <Price product={product} />
      <div className="actions"><Button size="small" variant="contained" disabled={!product.isAvailable} startIcon={<AddShoppingCart />} onClick={() => shop.add(product)}>В корзину</Button>
        <Button size="small" onClick={() => onPreview(product)}>Быстрый просмотр</Button></div>
    </div>
  </Card>;
}
