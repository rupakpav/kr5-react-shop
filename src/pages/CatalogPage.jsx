import { useState } from 'react';
import { Pagination } from '@mui/material';
import { useOutletContext, useParams, useNavigate } from 'react-router-dom';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { categories, defaultFilters, filterProducts } from '../utils/productUtils';
import NotFoundPage from './NotFoundPage';

export default function CatalogPage({ shop }) {
  const products = useOutletContext();
  const { category } = useParams();
  const navigate = useNavigate();
  const [filters, setFilters] = useState(defaultFilters);
  const [page, setPage] = useState(1);
  if (category && !Object.hasOwn(categories, category)) return <NotFoundPage />;
  const activeFilters = category ? { ...filters, category } : filters;
  const visibleProducts = filterProducts(products, activeFilters, shop.favorites);
  const pages = Math.ceil(visibleProducts.length / 6);
  const current = Math.min(page, pages || 1);
  function change(key, value) {
    setFilters(previous => ({ ...previous, [key]: value }));
    setPage(1);
    if (category && key === 'category') navigate(value === 'all' ? '/catalog' : '/category/' + value);
  }
  function reset() {
    setFilters(defaultFilters);
    setPage(1);
    if (category) navigate('/catalog');
  }
  return <><h1>{category ? categories[category] + ' мыши' : 'Каталог мышей'}</h1>
    <CatalogControls filters={activeFilters} change={change} reset={reset} />
    <p className="result-count" role="status">Найдено моделей: {visibleProducts.length}</p>
    <ProductList products={visibleProducts.slice((current - 1) * 6, current * 6)} shop={shop} onReset={reset} />
    {pages > 1 && <Pagination className="pagination" color="primary" page={current} count={pages} onChange={(_, next) => setPage(next)}
      getItemAriaLabel={(type, n) => type === 'page' ? 'Страница ' + n : type === 'next' ? 'Следующая страница' : 'Предыдущая страница'} />}
  </>;
}
