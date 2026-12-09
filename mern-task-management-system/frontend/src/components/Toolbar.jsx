export default function Toolbar({ filters, searchText, onSearch, onChange, onClear }) {
  return (
    <div className="toolbar">
      <input
        className="input search"
        type="search"
        placeholder="Search by title"
        aria-label="Search tasks by title"
        value={searchText}
        onChange={(e) => onSearch(e.target.value)}
      />

      <select className="input" aria-label="Filter by priority" value={filters.priority} onChange={(e) => onChange({ priority: e.target.value })}>
        <option value="">Any priority</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select className="input" aria-label="Filter by category" value={filters.category} onChange={(e) => onChange({ category: e.target.value })}>
        <option value="">Any category</option>
        <option>Personal</option>
        <option>Work</option>
        <option>Study</option>
        <option>Other</option>
      </select>

      <select className="input" aria-label="Sort tasks" value={filters.sort} onChange={(e) => onChange({ sort: e.target.value })}>
        <option value="latest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="dueDate">Due soonest</option>
        <option value="-dueDate">Due latest</option>
      </select>

      <label className="check">
        <input type="checkbox" checked={filters.overdue} onChange={(e) => onChange({ overdue: e.target.checked })} />
        Overdue only
      </label>

      {onClear && <button className="link" onClick={onClear}>Clear filters</button>}
    </div>
  );
}
