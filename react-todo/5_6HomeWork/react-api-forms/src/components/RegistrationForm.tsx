import { useRef, useState } from 'react';
import { FormData } from '../types';
import { validateForm } from '../utils/validation';

interface RegistrationFormProps {
  onSuccess: (data: FormData) => void;
}

export default function RegistrationForm({ onSuccess }: RegistrationFormProps) {
  const [form, setForm] = useState<FormData>({
    name: '', email: '', password: '', confirmPassword: '', age: '', agree: false,
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showPassword, setShowPassword] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  const errors = validateForm(form);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    const allTouched = Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);

    if (!isValid) {
      const firstErrorField = Object.keys(errors)[0];
      document.querySelector(`[name="${firstErrorField}"]`)?.focus();
      return;
    }

    onSuccess(form);
    setForm({ name: '', email: '', password: '', confirmPassword: '', age: '', agree: false });
    setTouched({});
    setShowPassword(false);
    nameRef.current?.focus();
  }

  const fieldStyle = (field: string) => ({
    width: '100%', padding: 10, borderRadius: 8,
    border: `1px solid ${touched[field] && errors[field] ? '#ef4444' : '#ddd'}`,
  });

  const renderError = (field: string) => 
    touched[field] && errors[field] ? <p style={{ color: '#ef4444', fontSize: 13, margin: '4px 0 0' }}>{errors[field]}</p> : null;

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }} noValidate>
      <div>
        <label>Имя</label>
        <input name="name" ref={nameRef} autoFocus value={form.name} onChange={handleChange} onBlur={handleBlur} style={fieldStyle('name')} />
        {renderError('name')}
      </div>
      <div>
        <label>Email</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur} style={fieldStyle('email')} />
        {renderError('email')}
      </div>
      <div>
        <label>Пароль</label>
        <div style={{ display: 'flex', gap: 6 }}>
          <input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={handleChange} onBlur={handleBlur} style={fieldStyle('password')} />
          <button type="button" onClick={() => setShowPassword(v => !v)} style={{ padding: '0 12px' }}>{showPassword ? '🙈' : '👁️'}</button>
        </div>
        {renderError('password')}
      </div>
      <div>
        <label>Повтор пароля</label>
        <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur} style={fieldStyle('confirmPassword')} />
        {renderError('confirmPassword')}
      </div>
      <div>
        <label>Возраст</label>
        <input name="age" type="number" value={form.age} onChange={handleChange} onBlur={handleBlur} style={fieldStyle('age')} />
        {renderError('age')}
      </div>
      <div>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input name="agree" type="checkbox" checked={form.agree} onChange={handleChange} onBlur={handleBlur} />
          Согласен с условиями
        </label>
        {renderError('agree')}
      </div>
      <button type="submit" disabled={!isValid} style={{
        padding: 12, background: isValid ? '#3b82f6' : '#9ca3af', color: 'white', border: 'none', borderRadius: 8, fontWeight: 600, cursor: isValid ? 'pointer' : 'not-allowed'
      }}>
        Зарегистрироваться
      </button>
    </form>
  );
}