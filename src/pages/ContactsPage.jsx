import { Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function ContactsPage() {
  return <><h1>Контакты</h1><div className="panel narrow"><h2>Учебный магазин mouseshop</h2>
    <dl className="specs"><div><dt>Телефон</dt><dd>+7 (900) 000-00-00</dd></div><div><dt>E-mail</dt><dd>info@example.com</dd></div>
      <div><dt>Город</dt><dd>Москва</dd></div></dl><h2>Обратная связь</h2>
    <p>Выберите модель и укажите вопрос в комментарии к заявке.</p><Button variant="contained" component={Link} to="/order">Перейти к форме</Button>
  </div></>;
}
