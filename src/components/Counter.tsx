// src/components/Counter.tsx
import type { FilterStatus } from "../types";

interface CounterProps {
  total: number;
  completed: number;
  currentFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
}

export function Counter({
  total,
  completed,
  currentFilter,
  onFilterChange,
}: CounterProps) {
  const active = Math.max(0, total - completed);
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="counter" aria-label="Статистика та фільтри">
      {/* Сітка лічильників */}
      <div className="counter__grid">
        <div
          className={`counter__card counter__card--total ${
            currentFilter === "all" ? "counter__card--selected" : ""
          }`}
          onClick={() => onFilterChange("all")}
          role="button"
          tabIndex={0}
          title="Показати всі завдання"
        >
          <span className="counter__label">Всього</span>
          <span className="counter__value">{total}</span>
        </div>

        <div
          className={`counter__card counter__card--active ${
            currentFilter === "active" ? "counter__card--selected" : ""
          }`}
          onClick={() => onFilterChange("active")}
          role="button"
          tabIndex={0}
          title="Показати тільки активні"
        >
          <span className="counter__label">В процесі</span>
          <span className="counter__value">{active}</span>
        </div>

        <div
          className={`counter__card counter__card--completed ${
            currentFilter === "completed" ? "counter__card--selected" : ""
          }`}
          onClick={() => onFilterChange("completed")}
          role="button"
          tabIndex={0}
          title="Показати тільки виконані"
        >
          <span className="counter__label">Виконано</span>
          <span className="counter__value">{completed}</span>
        </div>
      </div>

      {/* Смуга загального прогресу */}
      <div className="counter__progress">
        <div className="counter__progress-info">
          <span className="counter__progress-label">Прогрес виконання</span>
          <span className="counter__progress-value">{percentage}%</span>
        </div>
        <div className="counter__progress-bar">
          <div
            className="counter__progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </section>
  );
}