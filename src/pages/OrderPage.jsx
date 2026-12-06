import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Checkbox, FormControlLabel, FormHelperText, MenuItem } from '@mui/material';
import { Link, useOutletContext, useSearchParams } from 'react-router-dom';
import FormField from '../components/FormField';
import { cartSummary, money, productPrice } from '../utils/productUtils';
import { emptyForm, formattedPhone, today, validateOrderForm } from '../utils/formValidation';
import { readSaved, saveValue } from '../utils/storage';

function restoreDraft(products, selected) {
  const saved = readSaved('orderDraft', {});
  const draft = { ...emptyForm };
  for (const key of Object.keys(draft)) {
    if (typeof saved?.[key] === typeof draft[key]) draft[key] = saved[key];
  }
  const model = products.find(p => p.isAvailable && (String(p.id) === selected || p.slug === selected));
  if (selected) draft.product = model ? String(model.id) : '';
  if (!products.some(p => p.isAvailable && String(p.id) === draft.product)) draft.product = '';
  return draft;
}

export function OrderForm({ products, shop, selected, fromCart = false, fixedProduct = false }) {
  const [formData, setFormData] = useState(() => restoreDraft(products, selected));
  const [edited, setEdited] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [result, setResult] = useState('');
  const formRef = useRef(null);
  const summary = cartSummary(products, shop.items, shop.promo);
  const errors = validateOrderForm(formData, products, fromCart);
  useEffect(() => {
    if (edited) saveValue('orderDraft', formData);
  }, [formData, edited]);

  function change(event) {
    const { name, type, checked, value } = event.target;
    setFormData(previous => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
    setEdited(true);
  }
  function reset() {
    setEdited(false);
    setFormData({ ...emptyForm, product: fixedProduct ? selected : '' });
    setAttempted(false);
    saveValue('orderDraft', null);
  }
  function submit(event) {
    event.preventDefault();
    setAttempted(true);
    const first = Object.keys(errors)[0];
    if (first) {
      const field = formRef.current.elements.namedItem(first);
      if (first === 'product') formRef.current.querySelector('[role="combobox"]')?.focus();
      else field?.focus();
      return;
    }
    const model = products.find(p => String(p.id) === formData.product);
    const description = fromCart ? summary.count + ' шт. на ' + money(summary.total) : model.title + ' на ' + money(productPrice(model));
    setResult('Заявка подготовлена: ' + description + '.');
    if (fromCart) shop.clearCart();
    reset();
  }
  function field(name) {
    return { name, value: formData[name], onChange: change, error: attempted ? errors[name] : '' };
  }
  if (result) return <Alert severity="success">{result} <Link to="/catalog">Вернуться в каталог</Link></Alert>;
  if (fromCart && !summary.lines.length) return <Alert severity="info">Корзина пуста. <Link to="/catalog">Выбрать товары</Link></Alert>;
  return <form className="order-form" noValidate onSubmit={submit} ref={formRef}>
    {fromCart ? <div><h2>Состав заявки</h2><ul>{summary.lines.map(({ product, quantity }) => <li key={product.id}>{product.title} × {quantity}</li>)}</ul><strong>Итого {money(summary.total)}</strong></div> :
      <FormField {...field('product')} label="Модель" select required disabled={fixedProduct}>
        {products.filter(p => p.isAvailable).map(p => <MenuItem key={p.id} value={String(p.id)}>{p.title}</MenuItem>)}
      </FormField>}
    <FormField {...field('name')} label="Имя" required autoComplete="given-name" slotProps={{ htmlInput: { maxLength: 80 } }} />
    <div className="field-pair"><FormField {...field('email')} type="email" label="E-mail" required autoComplete="email" slotProps={{ htmlInput: { maxLength: 160 } }} />
      <FormField {...field('phone')} type="tel" label="Телефон" required autoComplete="tel" placeholder="+7 (900) 000-00-00"
        onBlur={() => setFormData(data => ({ ...data, phone: formattedPhone(data.phone) }))} /></div>
    <FormField {...field('date')} type="date" label="Желаемая дата" slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: today() } }} />
    <FormField {...field('comment')} label="Комментарий" multiline minRows={2} hint={formData.comment.length + ' / 300'} slotProps={{ htmlInput: { maxLength: 300 } }} />
    <div><FormControlLabel label="Согласен на обработку данных заявки" control={<Checkbox required name="agreement" checked={formData.agreement} onChange={change}
      slotProps={{ input: { 'aria-invalid': Boolean(attempted && errors.agreement), 'aria-describedby': attempted && errors.agreement ? 'agreement-error' : undefined } }} />} />
      {attempted && errors.agreement && <FormHelperText error id="agreement-error">{errors.agreement}</FormHelperText>}</div>
    {attempted && Object.keys(errors).length > 0 && <Alert severity="error">Проверьте выделенные поля.</Alert>}
    <small>Черновик сохраняется в этом браузере. Отправка заявки учебная.</small>
    <div className="actions"><Button type="submit" variant="contained">Оформить заявку</Button><Button onClick={reset}>Очистить форму</Button></div>
  </form>;
}

export default function OrderPage({ shop }) {
  const products = useOutletContext();
  const [params] = useSearchParams();
  return <><h1>Заявка</h1><div className="panel narrow"><OrderForm key={params.toString()} products={products} shop={shop}
    selected={params.get('product')} fromCart={params.get('from') === 'cart'} /></div></>;
}
