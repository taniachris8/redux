export type ServicesStatsProps = {
  searchTerm: string;
  found: number;
  total: number;
};

export function ServicesStats({
  searchTerm,
  found,
  total,
}: ServicesStatsProps) {
  return (
    <>
      <div className="stats-container">
        {!searchTerm && <p className="stats">{`Всего услуг: ${total}`}</p>}

        {searchTerm && found === 0 && (
          <p className="stats">Услуги не найдены</p>
        )}

        {searchTerm && found > 0 && (
          <p className="stats">{`Найдено: ${found} из ${total} услуг`}</p>
        )}
      </div>
    </>
  );
}
