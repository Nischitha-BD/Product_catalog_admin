'use client';
type Props = {
  current: number;
  total: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({ current, total, onPageChange }: Props) {
  const pages = [];
  for (let i = 1; i <= total; i++) pages.push(i);

  return (
    <div style={{ marginTop: 20 }}>
      {pages.map((p) => (
        <button
          key={p}
          style={{
            margin: '0 5px',
            fontWeight: current === p ? 'bold' : 'normal',
          }}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
