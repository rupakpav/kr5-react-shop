export const categories = { wired: 'Проводные', wireless: 'Беспроводные' };
export const money = value => value.toLocaleString('ru-RU') + ' ₽';
export const productPrice = product => product.price - Math.round(product.price * product.discountPercent / 100);
export const defaultFilters = { search: '', category: 'all', sort: 'default', available: false, favorites: false };

export function filterProducts(products, filters, favorites) {
  const query = filters.search.trim().toLocaleLowerCase('ru');
  const visible = products.filter(product =>
    product.title.toLocaleLowerCase('ru').includes(query)
    && (filters.category === 'all' || product.category === filters.category)
    && (!filters.available || product.isAvailable)
    && (!filters.favorites || favorites.includes(product.id))
  );
  if (filters.sort === 'asc') visible.sort((a, b) => productPrice(a) - productPrice(b));
  if (filters.sort === 'desc') visible.sort((a, b) => productPrice(b) - productPrice(a));
  if (filters.sort === 'title') visible.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return visible;
}

export function cartSummary(products, items, promo) {
  const lines = items.flatMap(item => {
    const product = products.find(p => p.id === item.productId && p.isAvailable);
    return product ? [{ product, quantity: item.quantity, amount: item.quantity * productPrice(product) }] : [];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const discount = promo === 'MOUSE10' ? Math.round(subtotal * 0.1) : 0;
  return { lines, subtotal, discount, total: subtotal - discount, count: lines.reduce((sum, line) => sum + line.quantity, 0) };
}
