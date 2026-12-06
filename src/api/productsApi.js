async function requestJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

export async function getProducts(signal) {
  const products = await requestJson('/products.json', signal);
  if (!Array.isArray(products)) throw new Error('Некорректный список товаров');
  return products;
}

export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find(product => String(product.id) === productId || product.slug === productId) ?? null;
}
