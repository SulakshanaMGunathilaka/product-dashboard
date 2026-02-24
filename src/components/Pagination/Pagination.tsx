interface Props {
  total: number;
  perPage: number;
  current: number;
  onChange: (page: number) => void;
}

const Pagination = ({ total, perPage, current, onChange }: Props) => {
  const pages = Math.ceil(total / perPage);

  return (
    <div className="pagination">
      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          onClick={() => onChange(i + 1)}
          className={current === i + 1 ? "active" : ""}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;