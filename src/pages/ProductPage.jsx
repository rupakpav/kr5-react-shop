import { Button } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import ProductLoader from '../components/ProductLoader';
import { ProductImage, Price } from '../components/ProductCard';
import { categories } from '../utils/productUtils';

export default function ProductPage({ shop }) {
  const { productId } = useParams();
  return <><Link className="back" to="/catalog">← В каталог</Link>
    <ProductLoader key={productId} productId={productId}>{product => product ? <article className="detail panel">
      <ProductImage product={product} large /><div>
        <Link to={'/category/' + product.category}>{categories[product.category]} мыши</Link>
        <h1>{product.title}</h1><p>{product.description}</p><Price product={product} />
        <p>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
        <dl className="specs">{[['Производитель', product.brand], ['Подключение', product.connection], ['Рейтинг', product.rating + ' из 5']].map(([key, value]) =>
          <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
        <div className="actions"><Button variant="contained" disabled={!product.isAvailable} onClick={() => shop.add(product)}>В корзину</Button>
          {product.isAvailable && <Button component={Link} to={'/order?product=' + product.id}>Оставить заявку</Button>}</div>
      </div>
    </article> : <h1>Товар не найден</h1>}</ProductLoader>
  </>;
}
