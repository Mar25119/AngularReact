import { useState } from 'react';
import TodoForm from './components/TodoForm';
import Filters from './components/Filters';
import TodoList from './components/TodoList';
import { Todo, Priority } from './types';

function App() {
    const [todos, setTodos] = useState<Todo[]>([
        { id: 1, text: 'Изучить useState', done: true, priority: 'high' },
        { id: 2, text: 'Разобраться со списками', done: false, priority: 'medium' },
    ]);
    const [filter, setFilter] = useState('all');

    function addTodo({ text, priority }: { text: string; priority: Priority }) {
        setTodos((prev) => [...prev, { id: Date.now(), text, priority, done: false }]);
    }

    function toggleTodo(id: number) {
        setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    }

    function deleteTodo(id: number) {
        setTodos((prev) => prev.filter((t) => t.id !== id));
    }

    function editTodo(id: number, newText: string) {
        setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: newText } : t)));
    }

    const counts = {
        all: todos.length,
        active: todos.filter((t) => !t.done).length,
        done: todos.filter((t) => t.done).length,
    };

    const visibleTodos = todos.filter((t) => {
        if (filter === 'active') return !t.done;
        if (filter === 'done') return t.done;
        return true;
    });

    return (
        <div style={{ maxWidth: 560, margin: '40px auto', padding: 20 }}>
            <h1>📝 Todo List</h1>
            <TodoForm onAdd={addTodo} />
            <Filters current={filter} onChange={setFilter} counts={counts} />

            {filter === 'done' && visibleTodos.length === 0 && counts.all > 0 && (
                <p style={{ color: '#f59e0b', fontStyle: 'italic' }}>Пока нет выполненных задач. Отметь что-нибудь ✅</p>
            )}

            <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
        </div>
    );
}

export default App;