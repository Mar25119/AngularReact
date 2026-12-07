import { FormData } from '../types';

export function validateForm(form: FormData): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!form.name.trim()) errors.name = 'Введите имя';
  else if (form.name.trim().length < 2) errors.name = 'Минимум 2 символа';

  if (!form.email.trim()) errors.email = 'Введите email';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Некорректный email';

  if (!form.password) errors.password = 'Введите пароль';
  else if (form.password.length < 6) errors.password = 'Минимум 6 символов';

  if (form.confirmPassword !== form.password) errors.confirmPassword = 'Пароли не совпадают';

  if (!form.age) errors.age = 'Введите возраст';
  else if (Number(form.age) < 18) errors.age = 'Только с 18 лет';

  if (!form.agree) errors.agree = 'Требуется согласие';

  return errors;
}