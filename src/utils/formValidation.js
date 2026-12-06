export const emptyForm = { product: '', name: '', email: '', phone: '', date: '', comment: '', agreement: false };

export function today() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
}

export function formattedPhone(value) {
  const digits = value.replace(/\D/g, '');
  if (!/^[78]\d{10}$/.test(digits) || !/^[\d+()\s-]+$/.test(value)) return value;
  return '+7 (' + digits.slice(1, 4) + ') ' + digits.slice(4, 7) + '-' + digits.slice(7, 9) + '-' + digits.slice(9);
}

export function validateOrderForm(data, products, fromCart) {
  const errors = {};
  if (!fromCart && !products.some(p => p.isAvailable && String(p.id) === data.product)) errors.product = 'Выберите доступную модель.';
  if (data.name.trim().length < 2) errors.name = 'Введите имя не короче двух символов.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Введите корректный e-mail.';
  if (!/^[78]\d{10}$/.test(data.phone.replace(/\D/g, '')) || !/^[\d+()\s-]+$/.test(data.phone)) errors.phone = 'Введите 11 цифр номера, начиная с 7 или 8.';
  if (data.date && data.date < today()) errors.date = 'Выберите сегодняшнюю или будущую дату.';
  const length = data.comment.trim().length;
  if ((length > 0 && length < 10) || data.comment.length > 300) errors.comment = 'Введите от 10 до 300 символов или оставьте поле пустым.';
  if (!data.agreement) errors.agreement = 'Для подготовки заявки нужно согласие.';
  return errors;
}
