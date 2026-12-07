import { useState } from 'react';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const priorityColors: Record<string, string> = {
    low: '#10b981',
    medium: '#f59e0b',
    high: '#ef4444',
  };

  function handleSave() {
    const trimmed = editText.trim();
    if (trimmed) onEdit(todo.id, trimmed);
    setIsEditing(false);
  }

  function handleCancel() {
    setEditText(todo.text);
    setIsEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  }

  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 12px 12px 8px', borderBottom: '1px solid #eee', borderLeft: `4px solid ${priorityColors[todo.priority]}` }}>
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />

      {isEditing ? (
        <input
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          style={{ flex: 1, padding: 6, borderRadius: 6, border: '1px solid #ddd' }}
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          style={{ flex: 1, cursor: 'pointer', textDecoration: todo.done ? 'line-through' : 'none', color: todo.done ? '#999' : '#1e293b' }}
        >
          {todo.text}
        </span>
      )}

      {isEditing ? (
        <>
          <button onClick={handleSave} style={{ cursor: 'pointer', background: 'none', border: 'none' }}>💾</button>
          <button onClick={handleCancel} style={{ cursor: 'pointer', background: 'none', border: 'none' }}>✖️</button>
        </>
      ) : (
        <button onClick={() => onDelete(todo.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: 18, color: '#ef4444' }}>✕</button>
      )}
    </li>
  );
}