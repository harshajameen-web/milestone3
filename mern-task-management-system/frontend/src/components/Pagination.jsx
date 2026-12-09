export default function Pagination({ page, totalPages, total, onPage }) {
  if (total === 0) return null;
  return (
    <div className="pager">
      <span className="muted">{total} {total === 1 ? 'task' : 'tasks'}</span>
      {totalPages > 1 && (
        <div className="pager-btns">
          <button className="btn btn-sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</button>
          <span className="muted">Page {page} of {totalPages}</span>
          <button className="btn btn-sm" disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
