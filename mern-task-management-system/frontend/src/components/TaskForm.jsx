import { useEffect, useRef, useState } from 'react';

export default function TaskForm({ task, onSave, onClose }) {
  const editing = Boolean(task);
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'Pending',
    priority: task?.priority || 'Medium',
    category: task?.category || 'Other',
    dueDate: task?.dueDate ? task.dueDate.slice(0, 10) : '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Enter a title for this task.');
    setSaving(true);
    setError('');
    const payload = { ...form, title: form.title.trim() };
    // Empty date: clear it when editing, omit it when creating
    if (!payload.dueDate) {
      if (editing) payload.dueDate = null;
      else delete payload.dueDate;
    }
    try {
      await onSave(payload, task?._id);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="form-title">
        <h2 id="form-title">{editing ? 'Edit task' : 'New task'}</h2>

        <label className="field">
          <span>Title</span>
          <input ref={titleRef} className="input" maxLength={100} value={form.title} onChange={set('title')} />
        </label>

        <label className="field">
          <span>Description (optional)</span>
          <textarea className="input" rows={3} maxLength={500} value={form.description} onChange={set('description')} />
        </label>

        <div className="grid2">
          <label className="field">
            <span>Status</span>
            <select className="input" value={form.status} onChange={set('status')}>
              <option>Pending</option><option>In Progress</option><option>Completed</option>
            </select>
          </label>
          <label className="field">
            <span>Priority</span>
            <select className="input" value={form.priority} onChange={set('priority')}>
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
          </label>
          <label className="field">
            <span>Category</span>
            <select className="input" value={form.category} onChange={set('category')}>
              <option>Personal</option><option>Work</option><option>Study</option><option>Other</option>
            </select>
          </label>
          <label className="field">
            <span>Due date (optional)</span>
            <input className="input" type="date" value={form.dueDate} onChange={set('dueDate')} />
          </label>
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="modal-actions">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </form>
    </div>
  );
}
