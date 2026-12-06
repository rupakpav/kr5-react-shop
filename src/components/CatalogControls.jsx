import { Button, Checkbox, FormControl, FormControlLabel, InputLabel, MenuItem, Select, TextField, useMediaQuery } from '@mui/material';
import { categories } from '../utils/productUtils';

export default function CatalogControls({ filters, change, reset }) {
  const small = useMediaQuery('(max-width: 700px)');
  const options = <>
    <div className="selects">
      <FormControl size="small"><InputLabel id="category-label">Категория</InputLabel>
        <Select labelId="category-label" label="Категория" value={filters.category} onChange={e => change('category', e.target.value)}>
          <MenuItem value="all">Все модели</MenuItem>
          {Object.entries(categories).map(([id, name]) => <MenuItem key={id} value={id}>{name}</MenuItem>)}
        </Select></FormControl>
      <FormControl size="small"><InputLabel id="sort-label">Сортировка</InputLabel>
        <Select labelId="sort-label" label="Сортировка" value={filters.sort} onChange={e => change('sort', e.target.value)}>
          <MenuItem value="default">По умолчанию</MenuItem><MenuItem value="asc">Сначала дешевле</MenuItem>
          <MenuItem value="desc">Сначала дороже</MenuItem><MenuItem value="title">По названию</MenuItem>
        </Select></FormControl>
    </div>
    <div className="checks">{[['available', 'Только в наличии'], ['favorites', 'Только избранное']].map(([key, label]) =>
      <FormControlLabel key={key} label={label} control={<Checkbox checked={filters[key]} onChange={e => change(key, e.target.checked)} />} />)}
      <Button onClick={reset}>Сбросить фильтры</Button></div>
  </>;
  return <section className="panel filters" aria-label="Фильтры каталога">
    <TextField fullWidth size="small" type="search" label="Поиск по названию" value={filters.search} onChange={e => change('search', e.target.value)} />
    {small ? <details><summary>Фильтры и сортировка</summary>{options}</details> : options}
  </section>;
}
