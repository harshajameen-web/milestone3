import { useCallback, useEffect, useState } from 'react';
import * as api from './api.js';
import StatsRail from './components/StatsRail.jsx';
import Toolbar from './components/Toolbar.jsx';
import TaskItem from './components/TaskItem.jsx';
import TaskForm from './components/TaskForm.jsx';
import Pagination from './components/Pagination.jsx';

const LIMIT = 6;
const INITIAL_FILTERS = {
  status: '',
  priority: '',
  category: '',
  search: '',
  sort: 'latest',
  overdue: false,
  page: 1,
};

export default function App() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [searchText, setSearchText] = useState('');
  const [tasks, setTasks] = useState([]);
  const [meta, setMeta] = useState({ total: 0, totalPages: 1 });
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formTask, setFormTask] = useState(undefined); // undefined = closed, null = new, object = edit
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getTasks({ ...filters, limit: LIMIT });
      setTasks(res.data);
      setMeta({ total: res.total, totalPages: res.totalPages });
    } catch (e) {
      setError(e.message);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const loadStats = useCallback(async () => {
    try {
      const res = await api.getStats();
      setStats(res.data);
    } catch {
      /* stats are non-critical */
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);
  useEffect(() => { loadStats(); }, [loadStats]);

  // Debounce search typing
  useEffect(() => {
    const t = setTimeout(() => {
      setFilters((f) => (f.search === searchText ? f : { ...f, search: searchText.trim(), page: 1 }));
    }, 350);
    return () => clearTimeout(t);
  }, [searchText]);

  const changeFilter = (patch) => setFilters((f) => ({ ...f, ...patch, page: 1 }));
  const clearFilters = () => { setSearchText(''); setFilters(INITIAL_FILTERS); };

  const refresh = () => { loadTasks(); loadStats(); };

  const handleSave = async (data, id) => {
    if (id) {
      await api.updateTask(id, data);
      showToast('Task updated');
    } else {
      await api.createTask(data);
      showToast('Task created');
    }
    setFormTask(undefined);
    refresh();
  };

  const handleStatus = async (task, status) => {
    try {
      await api.updateTask(task._id, { status });
      showToast(`Marked ${status}`);
      refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDelete = async (task) => {
    try {
      await api.deleteTask(task._id);
      showToast('Task deleted');
      // If that was the last item on the page, go back one page
      if (tasks.length === 1 && filters.page > 1) setFilters((f) => ({ ...f, page: f.page - 1 }));
      else refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const hasFilters =
    filters.status || filters.priority || filters.category || filters.search || filters.overdue;

  return (
    <div className="app">
      <header className="topbar">
        <h1>Tasks</h1>
        <button className="btn btn-primary" onClick={() => setFormTask(null)}>New task</button>
      </header>

      <div className="layout">
        <StatsRail stats={stats} active={filters.status} onSelect={(status) => changeFilter({ status })} />

        <main className="main">
          <Toolbar
            filters={filters}
            searchText={searchText}
            onSearch={setSearchText}
            onChange={changeFilter}
            onClear={hasFilters ? clearFilters : null}
          />

          {error && (
            <div className="alert" role="alert">
              {error} <button className="link" onClick={refresh}>Try again</button>
            </div>
          )}

          {loading && !tasks.length ? (
            <p className="muted pad">Loading tasks…</p>
          ) : tasks.length === 0 && !error ? (
            <div className="empty">
              <h2>{hasFilters ? 'No tasks match these filters' : 'No tasks yet'}</h2>
              <p>
                {hasFilters
                  ? 'Clear the filters or try a different search.'
                  : 'Add your first task to start tracking your work.'}
              </p>
              {hasFilters ? (
                <button className="btn" onClick={clearFilters}>Clear filters</button>
              ) : (
                <button className="btn btn-primary" onClick={() => setFormTask(null)}>New task</button>
              )}
            </div>
          ) : (
            <ul className={`list ${loading ? 'is-loading' : ''}`}>
              {tasks.map((t) => (
                <TaskItem
                  key={t._id}
                  task={t}
                  onEdit={() => setFormTask(t)}
                  onStatus={handleStatus}
                  onDelete={handleDelete}
                />
              ))}
            </ul>
          )}

          <Pagination
            page={filters.page}
            totalPages={meta.totalPages}
            total={meta.total}
            onPage={(page) => setFilters((f) => ({ ...f, page }))}
          />
        </main>
      </div>

      {formTask !== undefined && (
        <TaskForm task={formTask} onSave={handleSave} onClose={() => setFormTask(undefined)} />
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
