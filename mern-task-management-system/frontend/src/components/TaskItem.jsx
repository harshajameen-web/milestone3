import { useState } from 'react';

const fmt = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function TaskItem({ task, onEdit, onStatus, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const done = task.status === 'Completed';
  const overdue = task.dueDate && !done && new Date(task.dueDate) < new Date();

  return (
    <li className={`task prio-${task.priority.toLowerCase()} ${done ? 'is-done' : ''}`}>
      <input
        type="checkbox"
        className="tick"
        checked={done}
        aria-label={done ? `Mark "${task.title}" as pending` : `Mark "${task.title}" as completed`}
        onChange={() => onStatus(task, done ? 'Pending' : 'Completed')}
      />

      <div className="task-body">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-desc">{task.description}</p>}
        <div className="meta">
          <span className={`chip chip-prio-${task.priority.toLowerCase()}`}>{task.priority} priority</span>
          <span className="chip">{task.category}</span>
          {task.dueDate && (
            <span className={`chip ${overdue ? 'chip-overdue' : ''}`}>
              {overdue ? 'Overdue · ' : 'Due '}{fmt(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <select
          className="input input-sm"
          aria-label={`Status of ${task.title}`}
          value={task.status}
          onChange={(e) => onStatus(task, e.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <button className="btn btn-sm" onClick={onEdit}>Edit</button>
        {confirming ? (
          <>
            <button className="btn btn-sm btn-danger" onClick={() => onDelete(task)}>Delete task</button>
            <button className="btn btn-sm" onClick={() => setConfirming(false)}>Keep</button>
          </>
        ) : (
          <button className="btn btn-sm" onClick={() => setConfirming(true)}>Delete</button>
        )}
      </div>
    </li>
  );
}
