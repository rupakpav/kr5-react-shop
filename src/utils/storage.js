import { useEffect, useState } from 'react';

const prefix = 'mouseshop.kr5.';

export function readSaved(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveValue(key, value) {
  try {
    if (value === null) localStorage.removeItem(prefix + key);
    else localStorage.setItem(prefix + key, JSON.stringify(value));
  } catch {
    // При недоступном хранилище состояние остаётся в React до закрытия страницы.
  }
}

export function useSavedState(key, fallback, normalize) {
  const [value, setValue] = useState(() => normalize(readSaved(key, fallback)));
  useEffect(() => saveValue(key, value), [key, value]);
  return [value, setValue];
}
