import { AppBar, Badge, IconButton, Tooltip } from '@mui/material';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined';
import MouseOutlined from '@mui/icons-material/MouseOutlined';
import { Link, NavLink } from 'react-router-dom';

export default function Header({ count, mode, toggleTheme }) {
  const label = mode === 'dark' ? 'Светлая тема' : 'Тёмная тема';
  return <AppBar position="static" color="transparent" elevation={0} component="header">
    <div className="header-inner">
      <Link to="/" className="brand" aria-label="mouseshop — главная"><MouseOutlined />mouse<span>shop</span></Link>
      <nav aria-label="Основная навигация">
        {[['/', 'Главная'], ['/catalog', 'Каталог'], ['/order', 'Заявка'], ['/contacts', 'Контакты']].map(([to, label]) =>
          <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <Tooltip title={label}><IconButton aria-label={label} onClick={toggleTheme}>{mode === 'dark' ? <LightModeOutlined /> : <DarkModeOutlined />}</IconButton></Tooltip>
        <Tooltip title="Корзина"><IconButton component={NavLink} to="/cart" aria-label={'Корзина, товаров: ' + count}>
          <Badge badgeContent={count} max={999} color="primary"><ShoppingBagOutlined /></Badge>
        </IconButton></Tooltip>
      </div>
    </div>
  </AppBar>;
}
