import { useEffect, useState } from 'react';
import { getUsers, getUserById } from './api';
import { User } from './types';
import RegistrationForm from './components/RegistrationForm';

function App() {
  const [view, setView] = useState<'users' | 'register'>('users');

  // --- ЧАСТЬ 5: Состояние для каталога ---
  const [users, setUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState<string | null>(null);

  // Эффект 1: Загрузка списка (срабатывает 1 раз)
  useEffect(() => {
    const controller = new AbortController();
    setUsersLoading(true);
    setUsersError(null);

    getUsers(controller.signal)
      .then(setUsers)
      .catch((err) => { if (err.name !== 'AbortError') setUsersError(err.message); })
      .finally(() => setUsersLoading(false));

    return () => controller.abort();
  }, []);

  // Эффект 2: Загрузка деталей (срабатывает при смене selectedId)
  useEffect(() => {
    if (selectedId === null) { setSelectedUser(null); return; }
    const controller = new AbortController();
    setUserLoading(true);
    setUserError(null);

    getUserById(selectedId, controller.signal)
      .then(setSelectedUser)
      .catch((err) => { if (err.name !== 'AbortError') setUserError(err.message); })
      .finally(() => setUserLoading(false));

    return () => controller.abort();
  }, [selectedId]);

  // --- ЧАСТЬ 6: Обработчик успешной регистрации ---
  function handleRegistrationSuccess(data: any) {
    alert(`Успешная регистрация: ${data.name} (${data.email})`);
    setView('users'); // Возврат к каталогу
  }

  // --- Рендер ---
  if (view === 'register') {
    return (
      <div style={{ maxWidth: 450, margin: '40px auto', padding: 20 }}>
        <button onClick={() => setView('users')} style={{ marginBottom: 16, cursor: 'pointer' }}>← Назад к каталогу</button>
        <h1>Регистрация</h1>
        <RegistrationForm onSuccess={handleRegistrationSuccess} />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1>Каталог пользователей</h1>
        <button onClick={() => setView('register')} style={{ padding: '8px 16px', background: '#10b981', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          + Новая регистрация
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: 24 }}>
        <aside>
          <h3>Список</h3>
          {usersLoading && <p>Загрузка...</p>}
          {usersError && <p style={{ color: 'red' }}>Ошибка: {usersError}</p>}
          {!usersLoading && !usersError && (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {users.map((user) => (
                <li key={user.id} onClick={() => setSelectedId(user.id)} style={{
                  padding: '8px 12px', cursor: 'pointer', borderRadius: 6, marginBottom: 4,
                  background: selectedId === user.id ? '#dbeafe' : 'transparent'
                }}>
                  {user.name}
                </li>
              ))}
            </ul>
          )}
        </aside>
        <main>
          <h3>Детали</h3>
          {selectedId === null && <p style={{ color: '#888' }}>Выберите пользователя слева</p>}
          {userLoading && <p>Загрузка деталей...</p>}
          {userError && <p style={{ color: 'red' }}>Ошибка: {userError}</p>}
          {selectedUser && !userLoading && (
            <div style={{ background: 'white', padding: 20, borderRadius: 8, border: '1px solid #e2e8f0' }}>
              <h2>{selectedUser.name}</h2>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Телефон:</strong> {selectedUser.phone}</p>
              <p><strong>Сайт:</strong> {selectedUser.website}</p>
              <p><strong>Компания:</strong> {selectedUser.company.name}</p>
              <p><strong>Город:</strong> {selectedUser.address.city}</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;