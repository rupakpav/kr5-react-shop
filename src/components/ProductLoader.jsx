import { useEffect, useState } from 'react';
import { Alert, Button, LinearProgress, Stack } from '@mui/material';
import { getProductById, getProducts } from '../api/productsApi';

export default function ProductLoader({ productId, children }) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ isLoading: true });
  useEffect(() => {
    const controller = new AbortController();
    setState({ isLoading: true });
    const request = productId === undefined
      ? getProducts(controller.signal)
      : getProductById(productId, controller.signal);
    request.then(data => {
      if (!controller.signal.aborted) setState({ data });
    }).catch(error => {
      if (!controller.signal.aborted && error.name !== 'AbortError') setState({ error: true });
    });
    return () => controller.abort();
  }, [productId, attempt]);

  if (state.isLoading) return <Stack spacing={2} role="status">Загружаем товары…<LinearProgress /></Stack>;
  if (state.error) return <Alert severity="error" action={<Button color="inherit" onClick={() => setAttempt(n => n + 1)}>Повторить</Button>}>Не удалось загрузить товары.</Alert>;
  return children(state.data);
}
