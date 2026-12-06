import { useState } from 'react';
import { Alert, Button, IconButton, TextField } from '@mui/material';
import Add from '@mui/icons-material/Add';
import Remove from '@mui/icons-material/Remove';
import DeleteOutline from '@mui/icons-material/DeleteOutline';
import { Link, useOutletContext } from 'react-router-dom';
import { cartSummary, money, productPrice } from '../utils/productUtils';

export default function CartPage({ shop }) {
  const products = useOutletContext();
  const { lines, subtotal, discount, total } = cartSummary(products, shop.items, shop.promo);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  function apply(event) {
    event.preventDefault();
    if (code.trim().toUpperCase() !== 'MOUSE10') return setError('Промокод не найден.');
    shop.setPromo('MOUSE10');
    setError('');
    setCode('');
  }
  return <><h1>Корзина</h1>{!lines.length ? <Alert severity="info" action={<Button component={Link} to="/catalog">В каталог</Button>}>Корзина пуста.</Alert> :
    <div className="cart-layout"><div className="cart-lines">{lines.map(({ product, quantity, amount }) =>
      <article key={product.id} className="panel cart-line"><img src={'/images/' + product.slug + '-480.jpg'} alt="" />
        <div><h3><Link to={'/catalog/' + product.id}>{product.title}</Link></h3><small>{money(productPrice(product))} за шт.</small>
          <div className="actions"><IconButton aria-label={'Уменьшить количество ' + product.title} disabled={quantity <= 1} onClick={() => shop.setQuantity(product.id, quantity - 1)}><Remove /></IconButton>
            <span>{quantity}</span><IconButton aria-label={'Увеличить количество ' + product.title} disabled={quantity >= 99} onClick={() => shop.setQuantity(product.id, quantity + 1)}><Add /></IconButton>
            <IconButton aria-label={'Удалить ' + product.title} onClick={() => shop.setQuantity(product.id, 0)}><DeleteOutline /></IconButton></div>
        </div><strong>{money(amount)}</strong></article>)}</div>
      <aside className="panel"><h2>Сумма заявки</h2><dl className="specs"><div><dt>Товары</dt><dd>{money(subtotal)}</dd></div>
        {discount > 0 && <div><dt>Скидка по коду</dt><dd>−{money(discount)}</dd></div>}</dl>
        {shop.promo ? <div className="actions">{shop.promo}<Button onClick={() => shop.setPromo('')}>Убрать код</Button></div> :
          <form onSubmit={apply} className="promo"><TextField size="small" label="Промокод" value={code} error={Boolean(error)} helperText={error || 'MOUSE10 — скидка 10%'} onChange={e => { setCode(e.target.value); setError(''); }} />
            <Button type="submit">Применить</Button></form>}
        <p className="price">Итого {money(total)}</p><Button variant="contained" component={Link} to="/order?from=cart">Оформить заявку</Button>
      </aside></div>}</>;
}
