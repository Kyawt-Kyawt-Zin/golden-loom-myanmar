export function ListPagination({ pagination }) {
  if (pagination.pages <= 1) return null;
  return <nav aria-label="List pages" className="mt-5 flex flex-wrap items-center justify-end gap-3 text-sm"><button type="button" disabled={pagination.current === 1} onClick={() => pagination.setPage(pagination.current - 1)} className="rounded-lg border border-current px-3 py-2 disabled:opacity-40">Previous</button><span>Page {pagination.current} of {pagination.pages}</span><button type="button" disabled={pagination.current === pagination.pages} onClick={() => pagination.setPage(pagination.current + 1)} className="rounded-lg border border-current px-3 py-2 disabled:opacity-40">Next</button></nav>;
}
