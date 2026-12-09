const BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.');
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || `Request failed (${res.status})`);
  return body;
}

export const getTasks = (params) => {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== '' && v !== null && v !== undefined && v !== false) qs.set(k, v);
  });
  return request(`/api/tasks?${qs.toString()}`);
};
export const getStats = () => request('/api/tasks/stats');
export const createTask = (data) => request('/api/tasks', { method: 'POST', body: JSON.stringify(data) });
export const updateTask = (id, data) => request(`/api/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
export const deleteTask = (id) => request(`/api/tasks/${id}`, { method: 'DELETE' });
