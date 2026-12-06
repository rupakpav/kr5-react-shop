import { Alert, Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <><h1>404 · Страница не найдена</h1><Alert severity="info">Проверьте адрес или выберите товар в каталоге.</Alert>
    <Button component={Link} to="/catalog">Перейти в каталог</Button></>;
}
