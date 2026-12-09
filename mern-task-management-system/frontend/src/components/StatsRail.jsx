const TABS = [
  { label: 'All tasks', value: '', key: 'total' },
  { label: 'Pending', value: 'Pending', key: 'pending' },
  { label: 'In progress', value: 'In Progress', key: 'inProgress' },
  { label: 'Completed', value: 'Completed', key: 'completed' },
];

export default function StatsRail({ stats, active, onSelect }) {
  const { total, pending, inProgress, completed } = stats;
  const pct = (n) => (total ? (n / total) * 100 : 0);
  const done = total ? Math.round(pct(completed)) : 0;

  return (
    <aside className="rail" aria-label="Task summary">
      <div className="progress-head">
        <span className="progress-num">{done}%</span>
        <span className="muted">of {total} {total === 1 ? 'task' : 'tasks'} completed</span>
      </div>
      <div className="segbar" role="img" aria-label={`${pending} pending, ${inProgress} in progress, ${completed} completed`}>
        <span className="seg seg-pending" style={{ width: `${pct(pending)}%` }} />
        <span className="seg seg-progress" style={{ width: `${pct(inProgress)}%` }} />
        <span className="seg seg-done" style={{ width: `${pct(completed)}%` }} />
      </div>

      <nav className="status-nav">
        {TABS.map((t) => (
          <button
            key={t.label}
            className={`status-btn ${active === t.value ? 'is-active' : ''}`}
            aria-pressed={active === t.value}
            onClick={() => onSelect(t.value)}
          >
            <span>{t.label}</span>
            <span className="count">{stats[t.key]}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
