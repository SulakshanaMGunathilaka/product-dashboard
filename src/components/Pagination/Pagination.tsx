import "./Pagination.scss";

interface Props {
  total: number;
  perPage: number;
  current: number;
  onChange: (page: number) => void;
}

const ChevronLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const Pagination = ({ total, perPage, current, onChange }: Props) => {
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;

  // Build visible page numbers with ellipsis
  const getPages = (): (number | "…")[] => {
    if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);

    const result: (number | "…")[] = [1];

    if (current > 3) result.push("…");

    const start = Math.max(2, current - 1);
    const end   = Math.min(pages - 1, current + 1);

    for (let i = start; i <= end; i++) result.push(i);

    if (current < pages - 2) result.push("…");
    result.push(pages);

    return result;
  };

  return (
    <nav className="pagination" aria-label="Product pages">
      {/* Prev */}
      <button
        className="pagination__arrow"
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        aria-label="Previous page"
      >
        <ChevronLeft />
      </button>

      {/* Pages */}
      {getPages().map((p, i) =>
        p === "…" ? (
          <span key={`ellipsis-${i}`} className="pagination__ellipsis">…</span>
        ) : (
          <button
            key={p}
            className={`pagination__page${current === p ? " is-active" : ""}`}
            onClick={() => onChange(p as number)}
            aria-label={`Page ${p}`}
            aria-current={current === p ? "page" : undefined}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        className="pagination__arrow"
        onClick={() => onChange(current + 1)}
        disabled={current === pages}
        aria-label="Next page"
      >
        <ChevronRight />
      </button>
    </nav>
  );
};

export default Pagination;